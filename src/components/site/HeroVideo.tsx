import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Looping, silent background video for the hero. It starts only after mount and
 * only for visitors who have not asked for reduced motion; the still photo
 * underneath stays visible until then. The button stops and restarts it.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {
      // Autoplay refused by the browser: the photo stays and the button can start it.
    });
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar vídeo de fundo" : "Reproduzir vídeo de fundo"}
        className="absolute bottom-6 left-5 z-10 flex size-10 items-center justify-center rounded-full border border-input bg-background/70 text-foreground backdrop-blur-sm transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
      </button>
    </>
  );
}
