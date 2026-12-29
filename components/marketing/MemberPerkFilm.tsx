"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function MemberPerkFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function playTour() {
    const video = player.current;
    if (!video) return;
    setStarted(true);
    // Play in the tap gesture. Native controls remain available for a retry.
    video.controls = true;
    video.focus();
    void video.play().catch(() => video.focus());
  }

  return (
    <div className="perk-player">
      <video
        ref={player}
        className="perk-film"
        aria-label="Clear Boat Bahamas tour in Nassau with snorkeling and swimming pigs"
        src="/videos/clear-boat-bahamas-29-seconds.mp4"
        playsInline
        preload="none"
        controls
      />
      {!started && (
        <button type="button" onClick={playTour} aria-label="Play the 29-second Clear Boat Bahamas video">
          <Image src="/images/shoreday/clear-boat-bahamas-poster.webp" fill sizes="(max-width: 800px) 94vw, 560px" alt="" />
          <span aria-hidden="true">▶　Watch tour · 0:29</span>
        </button>
      )}
    </div>
  );
}
