'use client';

import { useEffect, useState } from 'react';

interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
}

const LABELS: Record<string, string> = {
  PushEvent: 'Pushed to',
  PullRequestEvent: 'Pull request activity in',
  CreateEvent: 'Created a branch, tag or repository in',
  ReleaseEvent: 'Published a release in',
  IssuesEvent: 'Issue activity in',
};

/** Latest public events, leaving out the automation-only activity bot repository. */
export function RecentActivity({ username }: { username: string }) {
  const [events, setEvents] = useState<GitHubEvent[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${username}/events/public?per_page=100`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: GitHubEvent[]) => {
        if (cancelled) return;
        setEvents(data.filter((e) => LABELS[e.type] && !e.repo.name.endsWith('/github-activity-bot')).slice(0, 8));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [username]);

  if (events.length === 0) return null;

  return (
    <section>
      <h3 className="px-1 pb-2 text-[13px] font-semibold text-white/50">Recent activity</h3>
      <ul className="divide-y divide-white/[0.07] overflow-hidden rounded-xl bg-white/[0.05] ring-[0.5px] ring-white/10">
        {events.map((event) => (
          <li key={event.id} className="flex justify-between gap-3 px-3.5 py-2 text-[12.5px] text-white/75">
            <span className="min-w-0 truncate">
              {LABELS[event.type]}{' '}
              <a href={`https://github.com/${event.repo.name}`} target="_blank" rel="noreferrer" className="text-cyan-300 hover:underline">
                {event.repo.name.split('/')[1]}
              </a>
            </span>
            <time className="shrink-0 text-white/40" dateTime={event.created_at}>
              {new Date(event.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
