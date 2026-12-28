"use client";

import dynamic from "next/dynamic";
import { Box } from "lucide-react";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

const Sculpture = dynamic(() => import("./hero-sculpture").then((module) => module.Sculpture), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function HeroVisual() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [eligible, setEligible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 720px) and (pointer: fine)");
    const update = () => {
      if (!preference.matches) {
        setEligible(false);
        setReady(false);
        return;
      }
      // Defer creating the renderer until the visitor opens the 3D view.
      setEligible(typeof window.WebGL2RenderingContext === "function");
    };
    update();
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(([item]) => setVisible(item.isIntersecting), { rootMargin: "120px" });
    if (host.current) observer.observe(host.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);

  return (
    <>
    <div className={"hero-art" + (ready && !failed ? " scene-ready" : "")} ref={host} aria-hidden="true">
      <div className="hero-art-inner">
        {/* The still is also the first-paint image for the interactive scene. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/titanium.webp" srcSet="/media/titanium-small.webp 640w, /media/titanium-medium.webp 960w, /media/titanium.webp 1500w" sizes="(max-width: 680px) 100vw, 72vw" width={1500} height={1000} alt="" fetchPriority="high" decoding="async" className="hero-still" />
        {eligible && interacted && !failed && (
          <div className="scene-layer" data-webgl={ready ? "ready" : "loading"}>
            <SceneBoundary onFailure={() => { setFailed(true); setReady(false); }}>
              <Sculpture active={visible} target={host} onReady={() => setReady(true)} onFailure={() => { setFailed(true); setReady(false); }} />
            </SceneBoundary>
          </div>
        )}
      </div>
    </div>
    {eligible && !failed && <button type="button" className="hero-3d-toggle micro" aria-pressed={interacted} onClick={() => { setReady(false); setInteracted(!interacted); }}>
      <Box size={16} /> {interacted ? ready ? "Still image" : "Loading 3D…" : "Explore in 3D"}
    </button>}
    {failed && <span className="sr-only" role="status">The still image is available on this device.</span>}
    </>
  );
}
