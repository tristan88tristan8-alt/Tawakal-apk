import { useEffect, useState } from 'react';
import {
  ClipboardList,
  Home,
  MessageSquare,
  User
} from 'lucide-react';
import { BerandaHomeView } from './components/BerandaHomeView';
import { CoverScreen } from './components/CoverScreen';
import { ForumView } from './components/ForumView';
import { MaterialDetailView } from './components/MaterialDetailView';
import { ProfileView } from './components/ProfileView';
import { QuizView } from './components/QuizView';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import {
  ForumPost,
  INITIAL_FORUM_POSTS,
  MATERIAL_TOPICS
} from './data/tawakalData';

type MainTab = 'home' | 'quiz' | 'forum' | 'profile';

interface StoredState {
  userName: string;
  completedTopicIds: number[];
  checkedHabits: string[];
  bestScore: number | null;
  forumPosts: ForumPost[];
}

const STORAGE_KEY = 'belajar-tawakal-kelompok1-v1';

const DEFAULT_STATE: StoredState = {
  userName: 'Sahabat',
  completedTopicIds: [],
  checkedHabits: [],
  bestScore: null,
  forumPosts: INITIAL_FORUM_POSTS
};

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      userName: parsed.userName || DEFAULT_STATE.userName,
      completedTopicIds: Array.isArray(parsed.completedTopicIds)
        ? parsed.completedTopicIds
        : [],
      checkedHabits: Array.isArray(parsed.checkedHabits) ? parsed.checkedHabits : [],
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : null,
      forumPosts:
        Array.isArray(parsed.forumPosts) && parsed.forumPosts.length > 0
          ? parsed.forumPosts
          : INITIAL_FORUM_POSTS
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [showCover, setShowCover] = useState(true);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const narrator = useSpeechNarrator();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const handleToggleCompleteTopic = (topicId: number) => {
    setState((prev) => {
      const exists = prev.completedTopicIds.includes(topicId);
      return {
        ...prev,
        completedTopicIds: exists
          ? prev.completedTopicIds.filter((id) => id !== topicId)
          : [...prev.completedTopicIds, topicId]
      };
    });
  };

  const handleToggleHabit = (habitId: string) => {
    setState((prev) => {
      const exists = prev.checkedHabits.includes(habitId);
      return {
        ...prev,
        checkedHabits: exists
          ? prev.checkedHabits.filter((id) => id !== habitId)
          : [...prev.checkedHabits, habitId]
      };
    });
  };

  const handleSaveQuizScore = (scorePercent: number) => {
    setState((prev) => ({
      ...prev,
      bestScore: prev.bestScore === null ? scorePercent : Math.max(prev.bestScore, scorePercent)
    }));
  };

  const handleAddForumPost = (topicId: number, content: string) => {
    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      author: state.userName,
      role: 'Peserta Belajar',
      topicId,
      createdAt: 'Baru saja',
      content,
      likes: 0,
      likedByUser: false
    };
    setState((prev) => ({
      ...prev,
      forumPosts: [newPost, ...prev.forumPosts]
    }));
  };

  const handleToggleLikePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      forumPosts: prev.forumPosts.map((post) => {
        if (post.id !== postId) return post;
        const nextLiked = !post.likedByUser;
        return {
          ...post,
          likedByUser: nextLiked,
          likes: nextLiked ? post.likes + 1 : Math.max(0, post.likes - 1)
        };
      })
    }));
  };

  const handleUpdateName = (name: string) => {
    setState((prev) => ({ ...prev, userName: name }));
  };

  const handleResetProgress = () => {
    setState((prev) => ({
      ...prev,
      completedTopicIds: [],
      checkedHabits: [],
      bestScore: null
    }));
  };

  const openTopic = (topicId: number) => {
    setSelectedTopicId(topicId);
    setActiveTab('home');
    const topic = MATERIAL_TOPICS.find((t) => t.id === topicId);
    if (topic && (!narrator.isSpeaking || narrator.spokenText !== topic.spokenIntro)) {
      narrator.speak(topic.spokenIntro);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchTab = (tab: MainTab) => {
    setActiveTab(tab);
    if (tab !== 'home') {
      setSelectedTopicId(null);
      narrator.stop();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showCover) {
    return (
      <CoverScreen
        completedCount={state.completedTopicIds.length}
        onStart={() => {
          setShowCover(false);
          narrator.speak(
            'Assalamualaikum sahabat! Selamat datang di Belajar Tawakal. Pilih salah satu dari tujuh materi untuk saya jelaskan.'
          );
        }}
      />
    );
  }

  return (
    <div className="min-h-screen warm-sand-canvas text-[#142234] flex flex-col">
      {/* Desktop & Tablet Top Bar (Strict 3-zone contract) */}
      <header className="sticky top-0 z-30 bg-[#F6F2E9]/92 backdrop-blur-md border-b border-[#E3DBC9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setSelectedTopicId(null);
              switchTab('home');
            }}
            className="text-lg font-bold tracking-tight text-[#142234] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Belajar Tawakal
          </button>

          {/* Zone 2: Clean Typography Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setSelectedTopicId(null);
                switchTab('home');
              }}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'home'
                  ? 'text-[#0D7A72] border-[#0D7A72] font-semibold'
                  : 'border-transparent hover:text-[#142234]'
              }`}
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => switchTab('quiz')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'quiz'
                  ? 'text-[#0D7A72] border-[#0D7A72] font-semibold'
                  : 'border-transparent hover:text-[#142234]'
              }`}
            >
              Kuis
            </button>
            <button
              type="button"
              onClick={() => switchTab('forum')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'forum'
                  ? 'text-[#0D7A72] border-[#0D7A72] font-semibold'
                  : 'border-transparent hover:text-[#142234]'
              }`}
            >
              Forum
            </button>
            <button
              type="button"
              onClick={() => switchTab('profile')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                activeTab === 'profile'
                  ? 'text-[#0D7A72] border-[#0D7A72] font-semibold'
                  : 'border-transparent hover:text-[#142234]'
              }`}
            >
              Profil
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => switchTab(activeTab === 'quiz' ? 'home' : 'quiz')}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0D7A72] text-white text-xs font-semibold hover:bg-[#0A625B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeTab === 'quiz' ? 'Daftar Materi' : 'Mulai Kuis'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 pb-20 md:pb-8">
        {activeTab === 'home' && selectedTopicId !== null && (
          <MaterialDetailView
            topicId={selectedTopicId}
            completedTopicIds={state.completedTopicIds}
            checkedHabits={state.checkedHabits}
            narrator={narrator}
            onToggleComplete={handleToggleCompleteTopic}
            onToggleHabit={handleToggleHabit}
            onSelectTopic={openTopic}
            onBackHome={() => setSelectedTopicId(null)}
            onOpenQuiz={() => switchTab('quiz')}
          />
        )}

        {activeTab === 'home' && selectedTopicId === null && (
          <BerandaHomeView
            userName={state.userName}
            completedTopicIds={state.completedTopicIds}
            narrator={narrator}
            onOpenTopic={openTopic}
            onOpenProfile={() => switchTab('profile')}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            bestScore={state.bestScore}
            onSaveScore={handleSaveQuizScore}
            onBackToMaterials={() => switchTab('home')}
          />
        )}

        {activeTab === 'forum' && (
          <ForumView
            posts={state.forumPosts}
            userName={state.userName}
            onAddPost={handleAddForumPost}
            onToggleLike={handleToggleLikePost}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            userName={state.userName}
            completedTopicIds={state.completedTopicIds}
            checkedHabits={state.checkedHabits}
            bestScore={state.bestScore}
            onUpdateName={handleUpdateName}
            onSelectTopic={openTopic}
            onShowCover={() => setShowCover(true)}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Navigation (Compact <= 15% viewport height) */}
      <nav
        aria-label="Navigasi utama"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-[#E3DBC9] grid grid-cols-4 items-center"
      >
        <button
          type="button"
          onClick={() => {
            setSelectedTopicId(null);
            switchTab('home');
          }}
          className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'home' ? 'text-[#0D7A72]' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[11px] font-medium leading-none">Home</span>
        </button>

        <button
          type="button"
          onClick={() => switchTab('quiz')}
          className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'quiz' ? 'text-[#0D7A72]' : 'text-slate-500'
          }`}
        >
          <ClipboardList className="w-5 h-5" />
          <span className="text-[11px] font-medium leading-none">Quiz</span>
        </button>

        <button
          type="button"
          onClick={() => switchTab('forum')}
          className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'forum' ? 'text-[#0D7A72]' : 'text-slate-500'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[11px] font-medium leading-none">Forum</span>
        </button>

        <button
          type="button"
          onClick={() => switchTab('profile')}
          className={`h-full flex flex-col items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'profile' ? 'text-[#0D7A72]' : 'text-slate-500'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[11px] font-medium leading-none">Profile</span>
        </button>
      </nav>
    </div>
  );
}
