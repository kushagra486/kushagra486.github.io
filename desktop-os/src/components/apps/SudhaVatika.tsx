'use client';

import { liveApps } from '@/lib/portfolioData';

const FEATURES = [
  'Website enquiry form creates the guest and lead in the staff dashboard',
  'Leads, follow-ups, bookings, payments, room stays, guests and reports, in English or Hindi',
  'Row-Level Security and database-level double-booking protection',
  'AI assistant with rule-based fallback; staff confirm before anything is saved',
  'WhatsApp and call-capture hooks are built and need provider setup',
  'GitHub Actions builds the Android apps and publishes the website',
];

const ACTION: Record<string, string> = { apk: 'Download', external: 'Sign-in page' };

export function SudhaVatika() {
  const parts = liveApps.filter((a) => a.group === 'sudha');

  return (
    <div className="mx-auto max-w-3xl space-y-4 text-sm">
      <div>
        <h2 className="text-[22px] font-bold tracking-tight text-white">Sudha Vatika Business Suite</h2>
        <p className="text-[13px] text-white/60">
          One setup for a banquet hall, lawn and guest-house business: website, staff dashboard, Android apps and automation.
        </p>
      </div>
      <ul className="space-y-2">
        {parts.map((p) => (
          <li key={p.slug}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 ring-[0.5px] ring-white/10 transition hover:bg-white/10"
            >
              <span className="text-xl">{p.emoji}</span>
              <span className="min-w-0 flex-1 font-medium text-white">{p.name}</span>
              <span className="text-[12px] text-cyan-300">{ACTION[p.kind ?? ''] ?? 'Visit'} ↗</span>
            </a>
          </li>
        ))}
      </ul>
      <ul className="list-disc space-y-1 pl-5 text-[13px] text-white/75">
        {FEATURES.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="mac-scroll overflow-x-auto rounded-xl ring-[0.5px] ring-white/10">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG in a static export */}
        <img src="/graphics/flow-sudha.svg" alt="Sudha Vatika suite flowchart" width={760} className="h-auto w-full min-w-[480px]" />
      </div>
    </div>
  );
}
