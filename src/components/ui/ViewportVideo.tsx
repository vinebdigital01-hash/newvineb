"use client";

import React, { useEffect, useRef, useState } from "react";

interface ViewportVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
}

/**
 * Truly lazy-loads and plays HTML5 video only when near/inside the viewport.
 * Prevents multi-megabyte MP4 downloads and memory spikes on initial page load.
 */
export function ViewportVideo({
  src,
  children,
  preload = "none",
  autoPlay: _ignoredAutoPlay,
  ...props
}: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          video.play()?.catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "600px", threshold: 0.01 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || !videoRef.current) return;
    try {
      videoRef.current.load();
      videoRef.current.play()?.catch(() => {});
    } catch {
      // Non-fatal playback error
    }
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      preload={shouldLoad ? "metadata" : preload}
      src={shouldLoad ? src : undefined}
      {...props}
    >
      {shouldLoad ? children : null}
    </video>
  );
}
