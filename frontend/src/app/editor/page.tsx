"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function EditorPage() {
  const [title, setTitle] = useState(
    "Cyberpunk 2077: The Phantom Liberty Update Review",
  );
  const [metaTitle, setMetaTitle] = useState(
    "Cyberpunk 2077: The Phantom Liberty Update Review",
  );
  const [metaDescription, setMetaDescription] = useState(
    "Night City has never looked this good. With the latest update, the sprawling metropolis feels more alive, dangerous, and immersive...",
  );
  const [slug, setSlug] = useState("cyberpunk-2077-update");
  const [category, setCategory] = useState("Reviews");
  const [tags, setTags] = useState(["Gaming", "CD Projekt Red", "RPG"]);

  const seoScore = 85;
  const metaTitleLength = metaTitle.length;
  const metaDescLength = metaDescription.length;

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen flex flex-col overflow-hidden tech-grid">
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-surface-border bg-background-light/90 dark:bg-background-dark/95 backdrop-blur-sm px-6 flex items-center justify-between z-50">
        <div className="flex items-center gap-4 flex-1">
          <Link
            href="/"
            className="flex items-center gap-2 text-primary font-bold tracking-wider"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>
              NEXUS<span className="text-white">OS</span>
            </span>
          </Link>
          <div className="h-6 w-px bg-surface-border mx-2"></div>
          {/* Document Status */}
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-yellow-500/10 text-yellow-500 text-xs font-medium border border-yellow-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
              Draft
            </span>
            <span className="text-slate-400 text-sm">Last saved 2m ago</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded text-sm font-medium text-slate-400 hover:text-white transition-colors">
            Save Draft
          </button>
          <button className="px-4 py-2 rounded text-sm font-medium text-primary border border-primary/30 hover:bg-primary/10 transition-colors flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            Preview
          </button>
          <button className="px-5 py-2 rounded bg-primary text-background-dark text-sm font-bold hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(0,255,255,0.3)] hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] flex items-center gap-2">
            Publish Now
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
          <div className="h-8 w-px bg-surface-border mx-2"></div>
          <div className="w-9 h-9 rounded-full bg-surface-dark border border-surface-border flex items-center justify-center font-bold text-primary">
            A
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Pane: Editor */}
        <section className="flex-1 flex flex-col relative overflow-y-auto scroll-smooth">
          <div className="max-w-3xl mx-auto w-full px-8 py-12 pb-32">
            {/* Cover Image Placeholder */}
            <div className="w-full h-64 rounded-lg overflow-hidden bg-surface-dark border border-surface-border mb-8 group relative cursor-pointer hover:border-primary/50 transition-colors">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbQyMaDQamCKO4zBVL-AtbRipJO99gBFn3drnlvpo0SB4QxJVNZ97Rxc5Kya_S9xF-95qpVtJslnoRfLMA1NSDMY6CUaTVQ97Jti78YdPCfIQm0C8oYPmCKZCbMKHN4f8Vdcn7XsxJjqny-mcyIBvF9rJBCIPt42ekEgqr1yzytB61kURKoEHz_fBtEWHEIj9A_fIgYdT_OYlCctXDNg3wwaMsWcRx8zCnYUdoZC7h2lXn9EkoUZkNitM_b1x3p0STsimEUEGb1Mns"
                alt="Cover"
                fill
                className="object-cover opacity-70 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="flex items-center gap-2 text-white font-medium bg-black/60 px-4 py-2 rounded backdrop-blur-md border border-white/20">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Change Cover
                </span>
              </div>
            </div>

            {/* Title Input */}
            <textarea
              className="w-full bg-transparent text-4xl font-extrabold text-white placeholder-slate-500 border-none focus:ring-0 resize-none overflow-hidden h-auto mb-4 p-0 leading-tight"
              placeholder="Article Title..."
              rows={1}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ minHeight: "60px" }}
            />

            {/* Editor Toolbar */}
            <div className="sticky top-4 z-10 mx-auto w-fit mb-8 bg-surface-dark/80 backdrop-blur-md border border-surface-border rounded-full px-4 py-2 flex items-center gap-1 shadow-lg">
              <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 12h12M6 6h12M6 18h12"
                  />
                </svg>
              </button>
              <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded transition-colors italic">
                I
              </button>
              <button className="p-1.5 text-primary bg-primary/10 rounded transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </button>
              <div className="w-px h-4 bg-surface-border mx-1"></div>
              <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
              <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </button>
              <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </button>
            </div>

            {/* Content Area */}
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-slate-300 leading-relaxed mb-6">
                Night City has never looked this good. With the latest update,
                the sprawling metropolis feels more alive, dangerous, and
                immersive than ever before.
              </p>
              <p className="text-slate-500 text-sm italic">
                Click to continue writing...
              </p>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="absolute bottom-0 left-0 right-0 bg-background-dark/95 backdrop-blur border-t border-surface-border p-3 flex justify-between px-8 text-xs text-slate-400 uppercase tracking-wider font-medium">
            <div className="flex gap-4">
              <span>Words: 432</span>
              <span>Reading Time: 2 min</span>
            </div>
            <div>
              Last Auto-Saved:{" "}
              {new Date().toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              AM
            </div>
          </div>
        </section>

        {/* Right Pane: SEO Inspector */}
        <aside className="w-[380px] bg-surface-dark border-l border-surface-border overflow-y-auto flex flex-col shrink-0">
          {/* Tabs */}
          <div className="flex border-b border-surface-border">
            <button className="flex-1 py-3 text-sm font-medium text-white border-b-2 border-primary bg-background-dark/30">
              SEO & Social
            </button>
            <button className="flex-1 py-3 text-sm font-medium text-slate-400 hover:text-white hover:bg-background-dark/30 transition-colors">
              Settings
            </button>
          </div>

          <div className="p-5 flex flex-col gap-8">
            {/* SEO Score Card */}
            <div className="bg-background-dark rounded border border-surface-border p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-white">SEO Score</span>
                <span className="text-2xl font-bold text-primary">
                  {seoScore}
                  <span className="text-sm text-slate-400 font-normal">
                    /100
                  </span>
                </span>
              </div>
              <div className="w-full bg-surface-border h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full"
                  style={{ width: `${seoScore}%` }}
                ></div>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-green-400">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Title length is optimal</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-green-400">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Keyphrase in slug</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-yellow-500">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Meta description is too short</span>
                </div>
              </div>
            </div>

            {/* Google Preview */}
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                Google Preview
              </h3>
              <div className="bg-white p-4 rounded border border-surface-border text-[#202124]">
                <div className="text-xs mb-1">
                  nexusos.com › reviews › cyberpunk...
                </div>
                <div className="text-[#1a0dab] text-lg leading-snug mb-1 hover:underline cursor-pointer">
                  {metaTitle}
                </div>
                <div className="text-[#4d5156] text-sm leading-snug">
                  Sep 28, 2024 — {metaDescription}
                </div>
              </div>
            </div>

            {/* Metadata Form */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Metadata
              </h3>
              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-medium uppercase">
                  URL Slug
                </label>
                <div className="flex items-center bg-background-dark rounded border border-surface-border px-3 py-2 focus-within:border-primary transition-colors">
                  <span className="text-slate-400 text-sm mr-1">/reviews/</span>
                  <input
                    className="bg-transparent border-none p-0 text-white text-sm w-full focus:ring-0 placeholder-slate-500"
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-medium uppercase flex justify-between">
                  Meta Title
                  <span
                    className={`text-[10px] ${
                      metaTitleLength >= 50 && metaTitleLength <= 60
                        ? "text-green-400"
                        : "text-yellow-500"
                    }`}
                  >
                    {metaTitleLength}/60
                  </span>
                </label>
                <input
                  className="w-full bg-background-dark text-white text-sm rounded border border-surface-border px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-500"
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-medium uppercase flex justify-between">
                  Meta Description
                  <span
                    className={`text-[10px] ${
                      metaDescLength >= 120 && metaDescLength <= 160
                        ? "text-green-400"
                        : "text-yellow-500"
                    }`}
                  >
                    {metaDescLength}/160
                  </span>
                </label>
                <textarea
                  className="w-full bg-background-dark text-white text-sm rounded border border-surface-border px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-500 resize-none"
                  rows={3}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                />
              </div>
            </div>

            {/* Taxonomy */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Taxonomy
              </h3>
              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-medium uppercase">
                  Category
                </label>
                <select
                  className="w-full bg-background-dark text-white text-sm rounded border border-surface-border px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none cursor-pointer"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Reviews</option>
                  <option>News</option>
                  <option>Features</option>
                  <option>Guides</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-400 font-medium uppercase">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary/10 text-primary border border-primary/20 px-2 py-1 rounded text-xs flex items-center gap-1 group cursor-pointer hover:bg-primary/20"
                    >
                      {tag}
                      <svg
                        className="w-3 h-3 group-hover:text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  ))}
                </div>
                <input
                  className="w-full bg-background-dark text-white text-sm rounded border border-surface-border px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-500"
                  placeholder="Add a tag..."
                  type="text"
                />
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
