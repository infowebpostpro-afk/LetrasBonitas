'use client';

import React, { useState } from 'react';
import { copyText } from '@/lib/clipboard';

interface QuickCopyChipProps {
  text: string;
  label?: string;
}

export const QuickCopyChip: React.FC<QuickCopyChipProps> = ({ text, label }) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      const ok = await copyText(text);
      if (ok) {
        setStatus('copied');
        setTimeout(() => setStatus('idle'), 1500);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 1800);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label ?? `Copiar ${text}`}
      className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-indigo-300 transition-colors text-left cursor-pointer min-h-[42px]"
    >
      <span className="text-base leading-snug text-slate-900 select-all">{text}</span>
      <span
        className={`text-xs font-semibold px-2 py-0.5 rounded-md shrink-0 ${
          status === 'copied'
            ? 'bg-emerald-100 text-emerald-700'
            : status === 'error'
              ? 'bg-rose-100 text-rose-700'
              : 'bg-white text-indigo-600 border border-slate-200'
        }`}
      >
        {status === 'copied' ? '✓ ¡Copiado!' : status === 'error' ? 'Error' : 'Copiar'}
      </span>
    </button>
  );
};

interface BioCopyCardProps {
  title: string;
  bio: string;
}

export const BioCopyCard: React.FC<BioCopyCardProps> = ({ title, bio }) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      const ok = await copyText(bio);
      if (ok) {
        setStatus('copied');
        setTimeout(() => setStatus('idle'), 1600);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 1800);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 1800);
    }
  };

  return (
    <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-2.5">
      <div>
        <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">{title}</div>
        <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed m-0">{bio}</p>
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copiar bio ${title}`}
          className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
            status === 'copied'
              ? 'bg-emerald-600 text-white'
              : status === 'error'
                ? 'bg-rose-600 text-white'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {status === 'copied' ? '✓ ¡Copiado!' : status === 'error' ? 'Error al copiar' : 'Copiar bio'}
        </button>
      </div>
    </div>
  );
};

