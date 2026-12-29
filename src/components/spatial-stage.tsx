"use client";

import dynamic from "next/dynamic";
import { Box, Image as Still, Pause, Play, Rotate3D } from "lucide-react";
import { Component, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Visual } from "@/content";
import { monitorSize, projectPreview } from "@/project-previews";
import { MonitorMedia, type MonitorMode } from "./monitor-media";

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
  dockControls?: boolean;
};

export function SpatialStage({ slug, visual, title, category, color = "#85dfff", dockControls = false }: StageProps) {
  const holder = useRef<HTMLDivElement>(null);
  const display = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [failedKey, setFailedKey] = useState("");
  const [projected, setProjected] = useState(false);
  const [media, setMedia] = useState<{ key: string; mode: MonitorMode } | null>(null);
  const key = slug + (compact ? ":compact" : ":desktop");
  const failed = failedKey === key;
  const showScene = Boolean((visual || title) && near && supported && !still && !failed);
  const mode = media?.key === key ? media.mode : null;
  const ready = Boolean(showScene && projected && mode);
  const preview = projectPreview(slug, compact);
  const texture = compact ? visual?.src.replace(/\.webp$/, "-small.webp") : visual?.src;
  const reportMode = useCallback((mode: MonitorMode) => setMedia({ key, mode }), [key]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const device = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    const refresh = () => {
      setSupported(motion.matches && typeof window.WebGL2RenderingContext === "function");
      setCompact(device.matches);
      if (!motion.matches) { setProjected(false); setMedia(null); }
    };
    const observer = new IntersectionObserver(([entry]) => {
      setNear(entry.isIntersecting);
      if (!entry.isIntersecting) { setProjected(false); setMedia(null); }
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

  const fail = () => { setFailedKey(key); setProjected(false); setMedia(null); };
  const controls = <>
    {ready && mode !== "poster" && <button type="button" className="stage-toggle preview-toggle micro" onClick={() => setPaused(!paused)}>
      {paused ? <Play size={15} /> : <Pause size={15} />}<span className="stage-toggle-label">{paused ? "Play preview" : "Pause preview"}</span>
    </button>}
    {supported && !failed && <button type="button" className="stage-toggle micro" onClick={() => { setProjected(false); setMedia(null); setStill(!still); }}
      aria-label={still ? "Enable 3D project frame" : "Use still project frame"}>
      {still ? <Rotate3D size={16} /> : ready ? <Still size={16} /> : <Box size={16} />}<span className="stage-toggle-label">{still ? "Live 3D" : ready ? "Still view" : "Loading 3D"}</span>
    </button>}
  </>;

  return (
    <div className={"spatial-stage spatial-project" + (ready ? " spatial-ready" : "")} style={{ "--stage-color": color } as CSSProperties}
      data-webgl={ready ? "ready" : showScene ? "loading" : "fallback"} data-preview={ready ? mode : undefined} data-stage="project" data-project={slug}>
      <div className="stage-viewport" ref={holder}>
        {visual ? <div className="spatial-flat-frame"><img key={visual.src} className="spatial-still" src={visual.src}
          srcSet={visual.src.replace(/\.webp$/, "-small.webp") + " 640w, " + visual.src + " 1240w"}
          sizes="(max-width: 760px) 96vw, 66vw" width={1240} height={775} alt={visual.alt} decoding="async" loading="lazy" /></div>
          : title && <div className="spatial-flat-frame spatial-title-frame" aria-hidden="true"><span className="micro">{category}</span><strong>{title}</strong></div>}
        {showScene && <div className="spatial-canvas" aria-hidden="true">
          <SceneBoundary onFailure={fail}>
            <Renderer host={holder} display={display} active={near} compact={compact}
              color={color} onFailure={fail} onReady={() => setProjected(true)} />
          </SceneBoundary>
          <div className="monitor-display" ref={display} style={monitorSize(compact)}>
            <MonitorMedia key={key} poster={texture} title={title} category={category} preview={preview} compact={compact}
              playing={ready && visible && !paused} onMode={reportMode} />
          </div>
        </div>}
      </div>
      {dockControls ? supported && !failed && <div className="stage-toolbar">{controls}</div> : controls}
    </div>
  );
}
