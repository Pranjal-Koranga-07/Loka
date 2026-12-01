import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Heart,
  MessageSquare,
  PenLine,
  Send,
  Vote,
} from 'lucide-react';
import { ArtifactArt } from '../components/ArtifactArt';
import { useApp } from '../context/AppContext';
import { REALMS } from '../data/characters';
import { PRODUCTS } from '../data/products';
import { CommunityPost, RealmId } from '../types';
import { formatShortDate, getRealmLabel } from '../utils/format';

const TAGS: ('All' | CommunityPost['tag'])[] = [
  'All',
  'Showcase',
  'Lore Theory',
  'Unboxing',
  'Restoration',
];

export const CommunityPage: React.FC = () => {
  const {
    communityPosts,
    likedPostIds,
    bookmarkedPostIds,
    toggleLikePost,
    toggleBookmarkPost,
    publishCommunityPost,
    poll,
    votedOptionId,
    voteOnPoll,
  } = useApp();

  const [tagFilter, setTagFilter] = useState<'All' | CommunityPost['tag']>('All');
  const [composerOpen, setComposerOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [realm, setRealm] = useState<RealmId>('suryavansha');
  const [tag, setTag] = useState<CommunityPost['tag']>('Showcase');
  const [featuredArtifact, setFeaturedArtifact] = useState<string>('');

  const filteredPosts = useMemo(() => {
    if (tagFilter === 'All') return communityPosts;
    return communityPosts.filter((p) => p.tag === tagFilter);
  }, [communityPosts, tagFilter]);

  const totalVotes = useMemo(
    () => poll.options.reduce((sum, o) => sum + o.votes, 0),
    [poll.options]
  );

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;
    publishCommunityPost({
      title,
      excerpt,
      realm,
      tag,
      featuredArtifact: featuredArtifact || undefined,
    });
    setTitle('');
    setExcerpt('');
    setFeaturedArtifact('');
    setComposerOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-ivory-300 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-800">
            Collectors &amp; Archivists
          </p>
          <h1 className="mt-2 font-display text-5xl text-obsidian-900">The Guild Hall</h1>
          <p className="mt-2 max-w-2xl text-sm text-obsidian-600">
            Shelf showcases, restoration guides, lore theories, and Council voting for upcoming
            Cycle III sculptures. Publishing a dispatch awards +25 Vault Shards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setComposerOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full bg-burgundy-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 shadow-card transition hover:bg-burgundy-900"
        >
          <PenLine className="h-4 w-4 text-gold-400" />
          {composerOpen ? 'Close Composer' : 'Publish Dispatch'}
        </button>
      </div>

      {/* Inline Dispatch Composer */}
      {composerOpen && (
        <form
          onSubmit={handlePublish}
          className="mt-8 rounded-3xl border border-gold-500/40 bg-ivory-50 p-6 shadow-editorial sm:p-8"
        >
          <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
            New Guild Hall Dispatch
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                Category
              </label>
              <select
                value={tag}
                onChange={(e) => setTag(e.target.value as CommunityPost['tag'])}
                className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-2 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
              >
                <option value="Showcase">Showcase</option>
                <option value="Lore Theory">Lore Theory</option>
                <option value="Unboxing">Unboxing</option>
                <option value="Restoration">Restoration</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                Realm Focus
              </label>
              <select
                value={realm}
                onChange={(e) => setRealm(e.target.value as RealmId)}
                className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-2 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
              >
                {REALMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                Featured Piece (Optional)
              </label>
              <select
                value={featuredArtifact}
                onChange={(e) => setFeaturedArtifact(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-2 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
              >
                <option value="">None specified</option>
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline of your showcase or lore note..."
              className="w-full rounded-xl border border-ivory-300 bg-ivory-100 px-4 py-2.5 text-sm text-obsidian-900 focus:border-gold-500 focus:outline-none"
            />
            <textarea
              rows={3}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Share display notes, lighting specs, or mythic observations..."
              className="w-full rounded-xl border border-ivory-300 bg-ivory-100 px-4 py-2.5 text-sm text-obsidian-900 focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-obsidian-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-burgundy-800"
            >
              <Send className="h-3.5 w-3.5 text-gold-400" />
              Post to Guild Hall
            </button>
          </div>
        </form>
      )}

      {/* Main Grid: Feed + Council Poll Sidebar */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Posts Column */}
        <div className="lg:col-span-8">
          <div className="mb-6 flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTagFilter(t)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  tagFilter === t
                    ? 'bg-obsidian-900 text-ivory-50'
                    : 'border border-ivory-300 bg-ivory-50 text-obsidian-700 hover:border-gold-500'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {filteredPosts.map((post) => {
              const isLiked = likedPostIds.includes(post.id);
              const isSaved = bookmarkedPostIds.includes(post.id);
              return (
                <article
                  key={post.id}
                  className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-card transition hover:border-gold-500/50"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="h-36 w-full shrink-0 overflow-hidden rounded-2xl bg-obsidian-900 sm:h-40 sm:w-32">
                      <ArtifactArt motif={post.motif} realm={post.realm} />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-obsidian-900">
                            {post.authorName}
                          </span>
                          <span className="font-mono text-[11px] text-obsidian-400">
                            {post.authorHandle}
                          </span>
                          <span className="rounded-full bg-gold-200/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-obsidian-800">
                            {post.authorRank}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-obsidian-400">
                          {formatShortDate(post.createdAt)}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full bg-burgundy-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-burgundy-800">
                          {post.tag}
                        </span>
                        <span className="rounded-full border border-ivory-300 bg-ivory-100 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-obsidian-600">
                          {getRealmLabel(post.realm)}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl font-semibold text-obsidian-900">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-obsidian-600">
                        {post.excerpt}
                      </p>

                      {post.featuredArtifact && (
                        <p className="mt-2.5 text-[11px] font-medium text-gold-600">
                          Featured Edition: {post.featuredArtifact}
                        </p>
                      )}

                      <div className="mt-4 flex items-center justify-between border-t border-ivory-300/80 pt-3">
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => toggleLikePost(post.id)}
                            className={`inline-flex items-center gap-1.5 text-xs font-medium transition ${
                              isLiked
                                ? 'text-burgundy-800'
                                : 'text-obsidian-500 hover:text-obsidian-900'
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                            <span className="font-mono">{post.likes}</span>
                          </button>

                          <span className="inline-flex items-center gap-1.5 text-xs text-obsidian-500">
                            <MessageSquare className="h-4 w-4" />
                            <span className="font-mono">{post.commentsCount}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleBookmarkPost(post.id)}
                          className={`inline-flex items-center gap-1 text-xs font-medium transition ${
                            isSaved
                              ? 'text-gold-600'
                              : 'text-obsidian-500 hover:text-obsidian-900'
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                          {isSaved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Council Poll & Guild Ranks */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-gold-500/40 bg-obsidian-900 p-6 text-ivory-100 shadow-editorial">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                <Vote className="h-3.5 w-3.5" />
                Cycle III Council Poll
              </span>
              <span className="font-mono text-[10px] text-ivory-300/70">{poll.closesIn}</span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-ivory-50">
              {poll.question}
            </h2>

            <div className="mt-5 space-y-3">
              {poll.options.map((opt) => {
                const pct =
                  totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                const isSelected = votedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(votedOptionId)}
                    onClick={() => voteOnPoll(opt.id)}
                    className={`w-full overflow-hidden rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-gold-400 bg-obsidian-800'
                        : 'border-obsidian-700 bg-obsidian-800/60 hover:border-gold-500/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <span className="font-medium text-ivory-100">{opt.label}</span>
                      {votedOptionId && (
                        <span className="shrink-0 font-mono font-semibold text-gold-400">
                          {pct}%
                        </span>
                      )}
                    </div>

                    {votedOptionId && (
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-obsidian-900">
                        <div
                          className="h-full rounded-full bg-gold-500 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {votedOptionId ? (
              <div className="mt-4 flex items-center gap-2 text-xs text-gold-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Vote recorded ({totalVotes} total council ballots)</span>
              </div>
            ) : (
              <p className="mt-4 text-[11px] text-ivory-300/70">
                Cast your ballot to earn +20 Vault Shards and influence Cycle III tooling.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
