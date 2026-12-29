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
  const [captureHeight, setCaptureHeight] = useState<number | null>(null);
  const [captureFailed, setCaptureFailed] = useState(false);
  const [headerHeight, setHeaderHeight] = useState<number | null>(null);
  const [headerFailed, setHeaderFailed] = useState(false);
  const [intro, setIntro] = useState<"loading" | "ready" | "failed">("loading");
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const storefront = preview?.storefront;
  const size = monitorSize(compact);
  const captureReady = captureHeight !== null && (!storefront || (headerHeight !== null && intro !== "loading"));
  const showVideo = Boolean(preview?.video && !videoFailed && (!storefront || captureFailed || headerFailed));
  const scrollEnd = Math.min(0, size.height - (headerHeight ?? 0) - (captureHeight ?? 0));
  const animated = playing && tabVisible;
  const mode = videoReady && showVideo ? "video" : captureReady ? "scroll" : posterReady || posterFailed || !poster ? "poster" : null;

  useEffect(() => {
    const sync = () => setTabVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !showVideo) return;
    if (animated) void element.play().catch(() => {});
    else element.pause();
    return () => element.pause();
  }, [animated, showVideo]);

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
      {preview && <div className={"monitor-capture" + (storefront ? " monitor-storefront" : "")}
        style={{
          "--monitor-scroll-end": scrollEnd + "px",
          "--storefront-midpoint": (scrollEnd * .43) + "px",
          "--storefront-header-height": (headerHeight ?? 0) + "px",
        } as CSSProperties}>
        <div className="monitor-capture-window">
          <img
            className="monitor-scroll"
            data-loaded={captureReady}
            data-visible={mode === "scroll"}
            data-playing={animated && mode === "scroll"}
            src={preview.scroll}
            alt=""
            decoding="async"
            onLoad={({ currentTarget }) => setCaptureHeight(currentTarget.naturalHeight * size.width / currentTarget.naturalWidth)}
            onError={() => setCaptureFailed(true)}
          />
          {storefront && intro !== "failed" && <img
            className="monitor-storefront-intro"
            data-loaded={captureReady}
            data-visible={mode === "scroll"}
            data-playing={animated && mode === "scroll"}
            src={storefront.intro}
            alt=""
            decoding="async"
            onLoad={() => setIntro("ready")}
            onError={() => setIntro("failed")}
          />}
        </div>
        {storefront && !headerFailed && <img
          className="monitor-storefront-header"
          data-visible={mode === "scroll"}
          src={storefront.header}
          alt=""
          decoding="async"
          onLoad={({ currentTarget }) => setHeaderHeight(currentTarget.naturalHeight * size.width / currentTarget.naturalWidth)}
          onError={() => setHeaderFailed(true)}
        />}
      </div>}
      {showVideo && <video
        ref={video}
        className="monitor-video"
        data-visible={videoReady}
        src={preview?.video}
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
