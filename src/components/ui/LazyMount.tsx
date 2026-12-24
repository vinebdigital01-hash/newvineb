"use client";

import React, { Component, useEffect, useRef, useState } from "react";

interface ErrorBoundaryState {
  hasError: boolean;
}

class SafeBoundary extends Component<
  { fallback?: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Prevent WebGL / canvas crashes from tearing down the whole page
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

interface LazyMountProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
  rootMargin?: string;
}

/**
 * Defers mounting heavy WebGL/Canvas components until near the viewport and
 * wraps them in an ErrorBoundary so GPU/WebGL context failures never crash the page.
 */
export function LazyMount({
  children,
  fallback = null,
  className = "",
  rootMargin = "350px",
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {visible ? <SafeBoundary fallback={fallback}>{children}</SafeBoundary> : fallback}
    </div>
  );
}
