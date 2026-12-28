"use client";

import dynamic from "next/dynamic";
import { Box, Image as Still, Pause, Play, Rotate3D } from "lucide-react";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { Visual } from "@/content";
import { projectPreview } from "@/project-previews";

const Renderer = dynamic(() => import("./project-scene").then((module) => module.SpatialRenderer), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

type StageProps = {
  slug: string;
  visual?: Visual;
  title?: string;
  category?: string;
  color?: string;
};

export function SpatialStage({ slug, visual, title, category, color = "#85dfff" }: StageProps) {
  const holder = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [supported, setSupported] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [failed, setFailed] = useState(false);
  const [readyKey, setReadyKey] = useState("");
  const key = visual?.src ?? title ?? "";
  const ready = Boolean(key && readyKey === key && near && supported && !still && !failed);
  const showScene = Boolean(key && near && supported && !still && !failed);
  const preview = projectPreview(slug, compact);
  const texture = compact ? visual?.src.replace(/\.webp$/, "-small.webp") : visual?.src;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const device = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    const refresh = () => {
      setSupported(motion.matches && typeof window.WebGL2RenderingContext === "function");
      setCompact(device.matches);
      if (!motion.matches) setReadyKey("");
    };
    const observer = new IntersectionObserver(([entry]) => {
      setNear(entry.isIntersecting);
      if (!entry.isIntersecting) setReadyKey("");
    }, { rootMargin: "80px" });
    const visibility = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .3), { threshold: .3 });
    if (holder.current) {
      observer.observe(holder.current);
      visibility.observe(holder.current);
    }
    refresh();
    motion.addEventListener("change", refresh);
    device.addEventListener("change", refresh);
    return () => { observer.disconnect(); visibility.disconnect(); motion.removeEventListener("change", refresh); device.removeEventListener("change", refresh); };
  }, []);

  const fail = () => { setFailed(true); setReadyKey(""); };

  return (
    <div className={"spatial-stage spatial-project" + (ready ? " spatial-ready" : "")} ref={holder}
      data-webgl={ready ? "ready" : near && supported && !still && !failed ? "loading" : "fallback"} data-stage="project">
      {visual ? <div className="spatial-flat-frame"><img key={visual.src} className="spatial-still" src={visual.src}
          srcSet={visual.src.replace(/\.webp$/, "-small.webp") + " 640w, " + visual.src + " 1240w"}
          sizes="(max-width: 760px) 96vw, 66vw" width={1240} height={775} alt={visual.alt} decoding="async" loading="lazy" /></div>
          : title && <div className="spatial-flat-frame spatial-title-frame" aria-hidden="true"><span className="micro">{category}</span><strong>{title}</strong></div>}
      {showScene && preview?.video && <video hidden ref={video} key={preview.video} src={preview.video} muted playsInline loop preload="metadata" />}
      {showScene && <div className="spatial-canvas" aria-hidden="true">
        <SceneBoundary onFailure={fail}>
          <Renderer host={holder} active={near} compact={compact} texture={texture} title={title} category={category} color={color}
            preview={preview} video={video} playing={ready && visible && !paused} onFailure={fail} onReady={() => setReadyKey(key)} />
        </SceneBoundary>
      </div>}
      {preview && ready && <button type="button" className="stage-toggle preview-toggle micro" onClick={() => setPaused(!paused)}>
        {paused ? <Play size={15} /> : <Pause size={15} />}{paused ? "Play preview" : "Pause preview"}
      </button>}
      {supported && !failed && <button type="button" className="stage-toggle micro" onClick={() => { setReadyKey(""); setStill(!still); }}
        aria-label={still ? "Enable 3D project frame" : "Use still project frame"}>
        {still ? <Rotate3D size={16} /> : ready ? <Still size={16} /> : <Box size={16} />}{still ? "Live 3D" : ready ? "Still view" : "Loading 3D"}
      </button>}
    </div>
  );
}
