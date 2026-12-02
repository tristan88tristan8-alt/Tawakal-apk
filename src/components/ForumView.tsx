import { useState, FormEvent } from 'react';
import { MessageSquare, Send, ThumbsUp } from 'lucide-react';
import { ForumPost, MATERIAL_TOPICS } from '../data/tawakalData';

interface ForumViewProps {
  posts: ForumPost[];
  userName: string;
  onAddPost: (topicId: number, content: string) => void;
  onToggleLike: (postId: string) => void;
}

export function ForumView({ posts, userName, onAddPost, onToggleLike }: ForumViewProps) {
  const [filterTopic, setFilterTopic] = useState<number | 'all'>('all');
  const [newTopicId, setNewTopicId] = useState<number>(1);
  const [draft, setDraft] = useState('');

  const filteredPosts =
    filterTopic === 'all' ? posts : posts.filter((post) => post.topicId === filterTopic);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddPost(newTopicId, trimmed);
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#DFD7C5] bg-white p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#142234]">
          Forum Diskusi &amp; Refleksi Tawakal
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Bagikan pemahaman, pertanyaan, atau pengalaman mempraktikkan sikap tawakal bersama Kelompok 1.
        </p>

        {/* Compose Reflection Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3 pt-5 border-t border-[#EFEAE0]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label htmlFor="forum-topic-select" className="text-xs font-semibold text-slate-600">
              Topik Pembahasan:
            </label>
            <select
              id="forum-topic-select"
              value={newTopicId}
              onChange={(e) => setNewTopicId(Number(e.target.value))}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] text-sm text-[#142234] focus:outline-none focus:border-[#0D7A72]"
            >
              {MATERIAL_TOPICS.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.numberLabel}. {topic.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            placeholder={`Tulis refleksi atau pertanyaan sebagai ${userName}...`}
            className="w-full rounded-xl border border-[#DFD7C5] bg-[#FAF7F0] p-3.5 text-sm text-[#142234] placeholder:text-slate-400 focus:outline-none focus:border-[#0D7A72]"
          />

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Mengirim sebagai <strong className="text-[#142234]">{userName}</strong>
            </span>
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#0D7A72] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#0A625B] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Refleksi</span>
            </button>
          </div>
        </form>
      </section>

      {/* Topic Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setFilterTopic('all')}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            filterTopic === 'all'
              ? 'bg-[#0D7A72] text-white border-[#0D7A72]'
              : 'bg-white text-[#142234] border-[#DFD7C5] hover:border-[#0D7A72]'
          }`}
        >
          Semua Topik ({posts.length})
        </button>
        {MATERIAL_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => setFilterTopic(topic.id)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filterTopic === topic.id
                ? 'bg-[#0D7A72] text-white border-[#0D7A72]'
                : 'bg-white text-[#142234] border-[#DFD7C5] hover:border-[#0D7A72]'
            }`}
          >
            {topic.numberLabel}. {topic.shortTitle}
          </button>
        ))}
      </div>

      {/* Forum Feed */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-[#DFD7C5] bg-white p-8 text-center">
          <MessageSquare className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="mt-3 text-sm font-semibold text-[#142234]">
            Belum ada catatan refleksi untuk topik ini
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Jadilah yang pertama membagikan pendapat atau pertanyaanmu melalui formulir di atas.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => {
            const topic = MATERIAL_TOPICS.find((t) => t.id === post.topicId);
            return (
              <article
                key={post.id}
                className="rounded-2xl border border-[#DFD7C5] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#142234]">{post.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.createdAt}</span>
                  </div>
                  {topic && (
                    <span className="font-semibold text-[#0D7A72]">
                      Materi {topic.numberLabel}: {topic.shortTitle}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm sm:text-base text-[#142234] leading-relaxed">
                  {post.content}
                </p>

                <div className="mt-4 pt-3 border-t border-[#EFEAE0] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onToggleLike(post.id)}
                    className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      post.likedByUser
                        ? 'bg-[#0D7A72]/10 text-[#0D7A72]'
                        : 'text-slate-600 hover:bg-[#FAF7F0] hover:text-[#142234]'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span className="tabular-nums">Bermanfaat ({post.likes})</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
