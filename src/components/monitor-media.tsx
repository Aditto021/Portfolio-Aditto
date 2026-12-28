"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { monitorSize, type ProjectPreview } from "@/project-previews";

export type MonitorMode = "poster" | "scroll" | "video";

type MonitorMediaProps = {
  poster?: string;
  title?: string;
  category?: string;
  preview?: ProjectPreview;
  compact: boolean;
  playing: boolean;
  onMode: (mode: MonitorMode) => void;
};

export function MonitorMedia({ poster, title, category, preview, compact, playing, onMode }: MonitorMediaProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [tabVisible, setTabVisible] = useState(true);
  const [posterReady, setPosterReady] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [scrollEnd, setScrollEnd] = useState<number | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const animated = playing && tabVisible;
  const mode = videoReady && !videoFailed ? "video" : scrollEnd !== null ? "scroll" : posterReady || posterFailed || !poster ? "poster" : null;

  useEffect(() => {
    const sync = () => setTabVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || videoFailed) return;
    if (animated) void element.play().catch(() => {});
    else element.pause();
    return () => element.pause();
  }, [animated, videoFailed]);

  useEffect(() => {
    if (mode) onMode(mode);
  }, [mode, onMode]);

  return (
    <>
      {(!poster || posterFailed) && <div className="monitor-title spatial-title-frame">
        <span className="micro">{category}</span><strong>{title}</strong>
      </div>}
      {poster && !posterFailed && <img
        className="monitor-poster"
        src={poster}
        alt=""
        decoding="async"
        onLoad={() => setPosterReady(true)}
        onError={() => setPosterFailed(true)}
      />}
      {preview && <img
        className="monitor-scroll"
        data-loaded={scrollEnd !== null}
        data-visible={scrollEnd !== null && mode !== "video"}
        data-playing={animated && mode === "scroll"}
        src={preview.scroll}
        alt=""
        decoding="async"
        onLoad={({ currentTarget }) => {
          const screen = monitorSize(compact);
          const height = currentTarget.naturalHeight * screen.width / currentTarget.naturalWidth;
          setScrollEnd(Math.min(0, screen.height - height));
        }}
        style={{ "--monitor-scroll-end": (scrollEnd ?? 0) + "px" } as CSSProperties}
      />}
      {preview?.video && !videoFailed && <video
        ref={video}
        className="monitor-video"
        data-visible={videoReady}
        src={preview.video}
        muted
        playsInline
        loop
        preload="metadata"
        onPlaying={() => setVideoReady(true)}
        onError={() => setVideoFailed(true)}
      />}
    </>
  );
}
