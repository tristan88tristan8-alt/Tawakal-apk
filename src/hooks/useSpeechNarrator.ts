import { useCallback, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

export interface SpeechNarratorState {
  isSpeaking: boolean;
  isMuted: boolean;
  spokenText: string;
  speak: (text: string) => void;
  stop: () => void;
  toggleMute: () => void;
  /** Mutable ref read directly by the Three.js render loop for 60fps lip-sync */
  mouthOpenRef: React.MutableRefObject<number>;
}

const PREFERRED_LANG_CODES = ['id-ID', 'in-ID', 'id', 'ms-MY'];

async function resolveNativeTtsLanguage(): Promise<string> {
  try {
    const { languages } = await TextToSpeech.getSupportedLanguages();
    const normalized = languages.map((l) => l.trim()).filter(Boolean);

    for (const preferred of PREFERRED_LANG_CODES) {
      const exact = normalized.find((l) => l.toLowerCase() === preferred.toLowerCase());
      if (exact) return exact;
    }

    const partialIndo = normalized.find((l) => {
      const low = l.toLowerCase();
      return low.startsWith('id') || low.startsWith('in') || low.startsWith('ms');
    });
    if (partialIndo) return partialIndo;

    if (normalized.length > 0) return normalized[0];
  } catch {
    // Fallback to checking id-ID directly
  }

  for (const preferred of PREFERRED_LANG_CODES) {
    try {
      const { supported } = await TextToSpeech.isLanguageSupported({ lang: preferred });
      if (supported) return preferred;
    } catch {
      // Try next code
    }
  }

  return 'id-ID';
}

export function useSpeechNarrator(): SpeechNarratorState {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [spokenText, setSpokenText] = useState('');

  const mouthOpenRef = useRef(0);
  const fallbackTimerRef = useRef<number | null>(null);
  const retryTimerRef = useRef<number | null>(null);
  const syllableIntervalRef = useRef<number | null>(null);
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;
  const speechSessionRef = useRef(0);
  const nativeLangCacheRef = useRef<string | null>(null);

  const clearTimers = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    if (syllableIntervalRef.current !== null) {
      window.clearInterval(syllableIntervalRef.current);
      syllableIntervalRef.current = null;
    }
  }, []);

  const stopNativeTts = useCallback(() => {
    if (Capacitor.isNativePlatform()) {
      TextToSpeech.stop().catch(() => {
        // Ignore stop errors when engine isn't active
      });
    }
  }, []);

  const stop = useCallback(() => {
    speechSessionRef.current += 1;
    clearTimers();
    stopNativeTts();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancel errors
      }
    }
    mouthOpenRef.current = 0;
    setIsSpeaking(false);
  }, [clearTimers, stopNativeTts]);

  const startLipSyncCadence = useCallback(() => {
    if (syllableIntervalRef.current !== null) {
      window.clearInterval(syllableIntervalRef.current);
    }
    let phase = 0;
    syllableIntervalRef.current = window.setInterval(() => {
      phase += 0.65;
      const pulse = 0.48 + 0.36 * Math.sin(phase * 2.1) + 0.16 * Math.cos(phase * 3.7);
      mouthOpenRef.current = Math.max(0.08, Math.min(1, pulse));
    }, 60);
  }, []);

  // Keep native Android TTS word boundary listener active for lip-sync
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let removed = false;
    let handlePromise: ReturnType<typeof TextToSpeech.addListener> | null = null;
    try {
      handlePromise = TextToSpeech.addListener('onRangeStart', () => {
        mouthOpenRef.current = 0.95;
      });
    } catch {
      // Ignore if listener unsupported
    }

    return () => {
      removed = true;
      handlePromise
        ?.then((h) => {
          if (removed) h.remove();
        })
        .catch(() => {});
    };
  }, []);

  const speak = useCallback(
    (text: string) => {
      const cleanText = text.trim();
      if (!cleanText) return;

      stop();
      const sessionId = speechSessionRef.current;
      setSpokenText(cleanText);
      setIsSpeaking(true);
      startLipSyncCadence();

      const estimatedDurationMs = Math.max(2800, Math.min(14000, cleanText.length * 78));

      // 1. Native Android / iOS via Capacitor TextToSpeech (offline device TTS engine)
      if (Capacitor.isNativePlatform() && !isMutedRef.current) {
        const runNativeSpeak = async (attempt = 0) => {
          if (speechSessionRef.current !== sessionId || isMutedRef.current) return;

          try {
            if (!nativeLangCacheRef.current) {
              nativeLangCacheRef.current = await resolveNativeTtsLanguage();
            }
            const lang = nativeLangCacheRef.current;

            await TextToSpeech.speak({
              text: cleanText,
              lang,
              rate: 1.0,
              pitch: 1.05,
              volume: 1.0,
              category: 'playback'
            });

            if (speechSessionRef.current === sessionId) {
              clearTimers();
              mouthOpenRef.current = 0;
              setIsSpeaking(false);
            }
          } catch (err) {
            const msg = String(err ?? '');
            // Android TextToSpeech service may still be binding right on app launch
            if (attempt < 2 && /not yet initialized|unavailable/i.test(msg)) {
              retryTimerRef.current = window.setTimeout(() => {
                void runNativeSpeak(attempt + 1);
              }, 450);
              return;
            }
            // Clear lang cache and retry once with default engine language if lang was rejected
            if (attempt === 0 && /unsupported|language/i.test(msg)) {
              nativeLangCacheRef.current = 'en-US';
              void runNativeSpeak(1);
              return;
            }

            if (speechSessionRef.current === sessionId) {
              fallbackTimerRef.current = window.setTimeout(() => {
                if (speechSessionRef.current === sessionId) {
                  clearTimers();
                  mouthOpenRef.current = 0;
                  setIsSpeaking(false);
                }
              }, estimatedDurationMs);
            }
          }
        };

        void runNativeSpeak(0);
        return;
      }

      // 2. Web Browser fallback (Web Speech API)
      const hasSpeechApi =
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined';

      if (hasSpeechApi && !isMutedRef.current) {
        try {
          const utterance = new SpeechSynthesisUtterance(cleanText);
          utterance.lang = 'id-ID';
          utterance.rate = 0.98;
          utterance.pitch = 1.08;

          const voices = window.speechSynthesis.getVoices();
          const indoVoice =
            voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
            voices.find((v) => v.lang.toLowerCase().includes('ms')) ||
            voices.find((v) => v.default);
          if (indoVoice) {
            utterance.voice = indoVoice;
          }

          let ended = false;
          const finish = () => {
            if (ended || speechSessionRef.current !== sessionId) return;
            ended = true;
            clearTimers();
            mouthOpenRef.current = 0;
            setIsSpeaking(false);
          };

          utterance.onboundary = () => {
            mouthOpenRef.current = 0.95;
          };
          utterance.onend = finish;
          utterance.onerror = finish;

          window.speechSynthesis.speak(utterance);

          fallbackTimerRef.current = window.setTimeout(finish, estimatedDurationMs + 2500);
          return;
        } catch {
          // Fall through to silent animated speech cadence
        }
      }

      // 3. Muted or unsupported TTS: animate mouth + subtitle cleanly
      fallbackTimerRef.current = window.setTimeout(() => {
        if (speechSessionRef.current === sessionId) {
          clearTimers();
          mouthOpenRef.current = 0;
          setIsSpeaking(false);
        }
      }, estimatedDurationMs);
    },
    [clearTimers, startLipSyncCadence, stop]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) {
        stopNativeTts();
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          try {
            window.speechSynthesis.cancel();
          } catch {
            // Ignore
          }
        }
      }
      return next;
    });
  }, [stopNativeTts]);

  useEffect(() => {
    return () => {
      clearTimers();
      stopNativeTts();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [clearTimers, stopNativeTts]);

  return {
    isSpeaking,
    isMuted,
    spokenText,
    speak,
    stop,
    toggleMute,
    mouthOpenRef
  };
}
