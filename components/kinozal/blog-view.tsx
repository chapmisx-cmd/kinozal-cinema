"use client";

import React, { useState } from "react";
import { BookOpen, Clock, Calendar, ArrowRight, X, Share2 } from "lucide-react";
import { BLOG_STORIES, BlogStory } from "@/data/kinozal";
import { StudioSpotlightCard } from "@/components/visual/studio-spotlight-card";

export function BlogView() {
  const [selectedStory, setSelectedStory] = useState<BlogStory | null>(null);

  return (
    <div className="space-y-12 pb-16">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cinema-gold/15 border border-cinema-gold/30 text-xs font-mono uppercase tracking-wider text-cinema-gold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Синефильские заметки</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-cinema-cream">
          Эссе и хроники из кинопроекционной
        </h1>
        <p className="text-xs sm:text-sm text-cinema-cream/60 font-sans leading-relaxed">
          Живые статьи кураторов без глянцевых штампов. Как мы ищем редкие бобины в Госфильмофонде, 
          почему плёнка пахнет уксусом и почему разговор после сеанса важнее рецензий.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_STORIES.map((story) => (
          <div
            key={story.id}
            onClick={() => setSelectedStory(story)}
            className="group p-6 rounded-2xl border border-cinema-border/60 bg-cinema-graphite flex flex-col justify-between space-y-6 hover:border-cinema-gold/60 transition-all cursor-pointer shadow-lg"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-cinema-cream/40">
                <span>{story.dateStr}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-cinema-gold" />
                  <span>{story.readTime}</span>
                </span>
              </div>

              <h2 className="text-xl font-serif font-bold text-cinema-cream group-hover:text-cinema-gold transition-colors leading-snug">
                {story.title}
              </h2>

              <p className="text-xs text-cinema-cream/70 font-sans line-clamp-3 leading-relaxed">
                {story.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-cinema-border/40 flex items-center justify-between">
              <span className="text-xs font-mono text-cinema-gold">{story.author}</span>
              <span className="text-xs font-mono text-cinema-cream/50 flex items-center gap-1 group-hover:text-cinema-cream">
                Читать <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Story Reader Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-cinema-graphite border border-cinema-gold/40 rounded-2xl p-6 sm:p-10 shadow-2xl custom-scrollbar space-y-6">
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-cinema-black/60 hover:bg-cinema-wine text-cinema-cream transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 border-b border-cinema-border/40 pb-4">
              <div className="text-xs font-mono text-cinema-gold flex items-center gap-2">
                <span>{selectedStory.dateStr}</span>
                <span>·</span>
                <span>{selectedStory.author}</span>
                <span>·</span>
                <span>{selectedStory.readTime} чтения</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-cinema-cream">
                {selectedStory.title}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-cinema-cream/85 font-serif leading-relaxed">
              {selectedStory.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-cinema-border/40 flex items-center justify-between">
              <span className="text-xs font-mono text-cinema-cream/50">
                Микро-кинотеатр «Кинозал» · Кривоколенный переулок
              </span>
              <button
                onClick={() => setSelectedStory(null)}
                className="px-4 py-2 rounded-xl bg-cinema-wine hover:bg-cinema-wine/80 text-xs font-mono text-cinema-cream uppercase"
              >
                Закрыть статью
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
