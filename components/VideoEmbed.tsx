"use client";

import { useEffect, useState } from "react";

// setTimeout overflows past ~24.8 days; re-arm in chunks below that.
const MAX_DELAY = 2 ** 31 - 1;

/**
 * YouTube embed. With `publishAt`, nothing renders until that moment, so a
 * scheduled video can ship ahead of its release without a redeploy.
 */
export function VideoEmbed({
  youtubeId,
  title,
  publishAt,
}: {
  youtubeId: string;
  title: string;
  publishAt?: string;
}) {
  const at = publishAt ? Date.parse(publishAt) : 0;
  const [live, setLive] = useState(!publishAt);

  useEffect(() => {
    if (!publishAt) return;
    let id: ReturnType<typeof setTimeout>;
    const arm = () => {
      const wait = at - Date.now();
      id = setTimeout(
        () => (wait <= MAX_DELAY ? setLive(true) : arm()),
        Math.max(0, Math.min(wait, MAX_DELAY)),
      );
    };
    arm();
    return () => clearTimeout(id);
  }, [at, publishAt]);

  if (!live) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
