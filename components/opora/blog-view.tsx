"use client";

import React, { useState } from "react";
import { BLOG_ARTICLES, BlogArticle } from "@/data/opora";
import { Clock, ArrowRight, X } from "lucide-react";

export function BlogView() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <section id="blog-section" className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
      
      {/* Header */}
      <div className="border-b border-border pb-6">
        <span className="text-xs font-semibold text-sage-700 uppercase tracking-widest block">
          БЕЗ ВОДЫ И «ПУТИ К СОВЕРШЕНСТВУ»
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
          Блог студии: коротко и по делу
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl font-sans">
          Ответы на частые вопросы новичков, физиология мышечной боли и правила стабильной привычки без срывов.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-sage-500/50 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-sage-100 dark:bg-sage-950 px-2.5 py-0.5 font-semibold text-sage-800 dark:text-sage-200">
                  {article.category}
                </span>
                <span className="text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-foreground leading-snug">
                {article.title}
              </h3>

              <p className="text-xs sm:text-sm text-muted-foreground font-sans leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-2 border-t border-border/70">
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="text-xs font-semibold text-sage-700 hover:text-sage-800 flex items-center gap-1.5"
              >
                <span>Читать статью полностью</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-semibold text-sage-700">{selectedArticle.category}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime} чтения</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 font-sans text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {selectedArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-border flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="rounded-xl bg-secondary px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-border transition-colors"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
