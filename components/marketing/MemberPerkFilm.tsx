"use client";

import { useEffect, useRef, useState } from "react";

export default function MemberPerkFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (!player.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: "250px" });
    observer.observe(player.current);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={player}
      className="perk-film"
      aria-label="Clear Boat Bahamas tour in Nassau with snorkeling and swimming pigs"
      src={nearViewport ? "/videos/clear-boat-bahamas-29-seconds.mp4" : undefined}
      poster={nearViewport ? "/images/shoreday/clear-boat-bahamas-poster.webp" : undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      controls
    />
  );
}
