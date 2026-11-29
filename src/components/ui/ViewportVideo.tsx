"use client";

import React, { useEffect, useRef } from "react";

interface ViewportVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src?: string;
}

/**
 * Plays HTML5 video only while visible in the viewport to prevent unnecessary
 * background GPU/CPU decoding during scroll on mobile, iPad, and laptops.
 */
export function ViewportVideo({
  src,
  children,
  preload = "metadata",
  ...props
}: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play()?.catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "120px", threshold: 0.01 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={videoRef} preload={preload} src={src} {...props}>
      {children}
    </video>
  );
}
