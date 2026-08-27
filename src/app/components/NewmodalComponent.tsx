'use client'

import React from 'react';
import { API_URLE } from './Url';
import { NewsData } from '../new/page';
import { X } from 'lucide-react';

interface modalprops {
  isOpen: boolean;
  onClose: () => void;
  news: NewsData | null;
}

const ModalNews: React.FC<modalprops> = ({ isOpen, onClose, news }) => {
  if (!isOpen || !news) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-[800px] rounded-2xl bg-white shadow-2xl overflow-hidden animate-slide-up max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-md transition hover:bg-white hover:text-slate-900"
        >
          <X size={18} />
        </button>

        <div className="relative h-[250px] w-full sm:h-[350px]">
          <img
            src={`${API_URLE}/images/news/${news.image}`}
            alt={news.name}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-[var(--fenix-orange)] text-white text-[11px] font-bold px-3 py-1 rounded-full">
                {news.newsdate}
              </span>
              {news.type && (
                <span className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  {news.type}
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-white sm:text-2xl">{news.name}</h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-[var(--fenix-muted)] whitespace-pre-line">
            {news.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModalNews;
