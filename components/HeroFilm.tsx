"use client";
import { useEffect, useRef, useState } from "react";

/* The film of the platform under the homepage title. It has no sound and repeats.
   Nothing is downloaded before the window is on the screen, except the first picture.
   For a new film, give the files a new number: browsers keep the old ones for a month. */
const FILM = "/film/platform-1";

export default function HeroFilm() {
  const film = useRef<HTMLVideoElement | null>(null);
  /** The visitor's own choice, or their system asks for less motion. */
  const stopped = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    // React leaves the attribute out of the page, and browsers start only silent films by themselves.
    video.muted = true;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stopped.current) video.play().catch(() => {});
      },
      { threshold: 0.2 }
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const video = film.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (stopped.current) video.pause();
    else video.play().catch(() => {});
  };

  return (
    <div className="hero-film">
      <video
        ref={film}
        width="1000"
        height="476"
        muted
        loop
        playsInline
        preload="none"
        poster={`${FILM}.webp`}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="The Clarytas platform with an invented company: a company search, the sources answering one by one, the summary with a risk score, the owners, the report and the regulatory map."
      >
        <source src={`${FILM}-phone.mp4`} type="video/mp4" media="(max-width: 500px)" />
        <source src={`${FILM}.webm`} type="video/webm" />
        <source src={`${FILM}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={isPlaying ? "Pause the film" : "Play the film"}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={isPlaying ? "M3 2h3v10H3zM8 2h3v10H8z" : "M3.5 1.5v11l8.5-5.5z"} />
        </svg>
      </button>
    </div>
  );
}
