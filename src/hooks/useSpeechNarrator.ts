import { useCallback, useEffect, useRef, useState } from 'react';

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

export function useSpeechNarrator(): SpeechNarratorState {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [spokenText, setSpokenText] = useState('');

  const mouthOpenRef = useRef(0);
  const fallbackTimerRef = useRef<number | null>(null);
  const syllableIntervalRef = useRef<number | null>(null);
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const clearTimers = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (syllableIntervalRef.current !== null) {
      window.clearInterval(syllableIntervalRef.current);
      syllableIntervalRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancel errors
      }
    }
    mouthOpenRef.current = 0;
    setIsSpeaking(false);
  }, [clearTimers]);

  const startLipSyncCadence = useCallback(() => {
    if (syllableIntervalRef.current !== null) {
      window.clearInterval(syllableIntervalRef.current);
    }
    let phase = 0;
    syllableIntervalRef.current = window.setInterval(() => {
      phase += 0.65;
      // Natural syllable cadence between 0.15 and 0.95
      const pulse = 0.48 + 0.36 * Math.sin(phase * 2.1) + 0.16 * Math.cos(phase * 3.7);
      mouthOpenRef.current = Math.max(0.08, Math.min(1, pulse));
    }, 60);
  }, []);

  const speak = useCallback(
    (text: string) => {
      const cleanText = text.trim();
      if (!cleanText) return;

      stop();
      setSpokenText(cleanText);
      setIsSpeaking(true);
      startLipSyncCadence();

      // Estimate duration (~12.5 chars/sec for Indonesian speech) for reliable fallback
      const estimatedDurationMs = Math.max(2800, Math.min(14000, cleanText.length * 78));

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
            if (ended) return;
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

          // Safety timeout in case a headless/iframe browser silently stalls onend
          fallbackTimerRef.current = window.setTimeout(finish, estimatedDurationMs + 2500);
          return;
        } catch {
          // Fall through to silent animated speech cadence
        }
      }

      // Muted or unsupported TTS: animate mouth + subtitle cleanly for the speech duration
      fallbackTimerRef.current = window.setTimeout(() => {
        clearTimers();
        mouthOpenRef.current = 0;
        setIsSpeaking(false);
      }, estimatedDurationMs);
    },
    [clearTimers, startLipSyncCadence, stop]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [clearTimers]);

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
