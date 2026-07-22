import React, { useState, useEffect } from 'react';
import { Newspaper, Search, Calendar, Tag, Clock, ThumbsUp, Share2, BookOpen, ExternalLink } from 'lucide-react';
import { BlogPost } from '../../types/portfolio.js';
import { Card } from '../ui/Card.js';
import { Modal } from '../ui/Modal.js';
import { playUiSound } from '../../utils/audio.js';

export const BlogSection: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/blog');
      if (res.ok) {
        const data: BlogPost[] = await res.json();
        setPosts(data.filter((p) => p.status === 'Published'));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['Semua', ...Array.from(new Set(posts.map((p) => p.category)))];

  const filteredPosts = posts.filter((post) => {
    const matchesCat = selectedCategory === 'Semua' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playUiSound('success');
    setLikesMap((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  if (loading || posts.length === 0) return null;

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(6,182,212,0.15)]">
          <Newspaper className="w-4 h-4 text-cyan-400" />
          Technical Articles & Insights
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-sky-50">
          Blog & <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500">Artikel Teknis</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-sky-300 max-w-2xl mx-auto">
          Catatan arsitektur software, tips optimasi React 19, implementasi AI Agent, dan praktik Cloud DevOps.
        </p>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playUiSound('click');
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-white/60 dark:bg-[#070d19]/80 border border-sky-100 dark:border-cyan-500/20 text-slate-600 dark:text-sky-300 hover:border-cyan-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari topik / tag artikel..."
            className="w-full pl-9 pr-4 py-2 bg-white/70 dark:bg-[#070d19]/90 border border-sky-200 dark:border-cyan-500/30 rounded-xl text-xs text-slate-900 dark:text-sky-100 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <Card
            key={post.id}
            onClick={() => {
              playUiSound('click');
              setReadingPost(post);
            }}
            className="group hover:border-cyan-400/60 transition-all duration-300 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-cyan-400 border border-cyan-400/40">
                  {post.category}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-3 text-[10px] text-slate-500 dark:text-sky-300">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" /> {new Date(post.createdAt).toLocaleDateString('id-ID')}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-cyan-400" /> ~{Math.max(2, Math.ceil(post.content.length / 500))} mnt baca
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 dark:text-sky-50 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-sky-300/80 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 pt-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/20">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-[#030712]/80 border-t border-sky-100 dark:border-cyan-500/20 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => handleLike(post.id, e)}
                className="text-xs font-bold text-slate-600 dark:text-sky-300 hover:text-cyan-400 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ThumbsUp className="w-3.5 h-3.5 text-cyan-400" />
                <span>{(likesMap[post.id] || 12) + (post.id ? 5 : 0)} Suka</span>
              </button>

              <span className="text-xs font-bold text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Baca Artikel <BookOpen className="w-3.5 h-3.5" />
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Reader Article Modal */}
      {readingPost && (
        <Modal
          isOpen={!!readingPost}
          onClose={() => setReadingPost(null)}
          title={readingPost.title}
        >
          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
            <img
              src={readingPost.coverImage}
              alt={readingPost.title}
              className="w-full aspect-video rounded-2xl object-cover border border-cyan-500/30 shadow-lg"
            />

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-sky-300 border-b border-sky-100 dark:border-cyan-500/20 pb-2">
              <span className="font-bold text-cyan-400 uppercase">{readingPost.category}</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Diterbitkan: {new Date(readingPost.createdAt).toLocaleDateString('id-ID')}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-sky-200 italic bg-cyan-950/30 p-3 rounded-xl border-l-4 border-cyan-400">
              {readingPost.excerpt}
            </p>

            <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-slate-800 dark:text-sky-100 whitespace-pre-line font-sans leading-relaxed">
              {readingPost.content}
            </div>

            <div className="pt-4 border-t border-sky-100 dark:border-cyan-500/20 flex items-center justify-between">
              <button
                onClick={(e) => handleLike(readingPost.id, e)}
                className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-400/40 text-cyan-400 font-bold text-xs flex items-center gap-2 hover:bg-cyan-500/20 transition-all cursor-pointer"
              >
                <ThumbsUp className="w-4 h-4" />
                Sukai Artikel Ini ({(likesMap[readingPost.id] || 12) + 5})
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  playUiSound('success');
                  alert('Tautan artikel disalin ke clipboard!');
                }}
                className="px-4 py-2 rounded-xl bg-white/60 dark:bg-slate-800 border border-sky-200 dark:border-sky-700 text-slate-700 dark:text-sky-200 font-bold text-xs flex items-center gap-1.5 hover:bg-sky-100 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-cyan-400" /> Bagikan
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
