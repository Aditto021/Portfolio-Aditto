"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  CanvasTexture, Color, MathUtils, SRGBColorSpace, TextureLoader, VideoTexture,
  type Group, type Texture,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { ProjectPreview } from "@/project-previews";

type StageScene = {
  host: RefObject<HTMLDivElement | null>;
  active: boolean;
  compact: boolean;
  texture?: string;
  title?: string;
  category?: string;
  color: string;
  playing: boolean;
  preview?: ProjectPreview;
  video: RefObject<HTMLVideoElement | null>;
  onReady: () => void;
  onFailure: () => void;
};

function makeTitleTexture(title: string, category: string, color: string) {
  const paper = document.createElement("canvas");
  paper.width = 960;
  paper.height = 600;
  const brush = paper.getContext("2d");
  if (!brush) return;
  const background = brush.createLinearGradient(0, 600, 960, 0);
  background.addColorStop(0, "#080e18");
  background.addColorStop(1, "#253b4e");
  brush.fillStyle = background;
  brush.fillRect(0, 0, paper.width, paper.height);
  brush.strokeStyle = "#9cd2e22b";
  for (let n = 0; n < 28; n++) {
    brush.beginPath(); brush.moveTo(40 + n * 35, 600); brush.lineTo(620 + n * 35, 0); brush.stroke();
  }
  brush.fillStyle = color;
  brush.fillRect(66, 96, 43, 3);
  brush.font = "700 22px monospace";
  brush.fillText(category.toUpperCase(), 123, 104);
  brush.fillStyle = "#f2f7fe";
  brush.font = "700 74px system-ui, sans-serif";
  const lines = title.split(/\s+/).reduce<string[]>((stack, word) => {
    const index = stack.length - 1;
    const next = stack[index] + (stack[index] ? " " : "") + word;
    if (stack[index] && brush.measureText(next).width > 825) stack.push(word);
    else stack[index] = next;
    return stack;
  }, [""]);
  lines.forEach((line, index) => brush.fillText(line, 65, 230 + index * 83, 825));
  return new CanvasTexture(paper);
}

function MonitorPreview({ capture, video, playing }: { capture: ProjectPreview; video: StageScene["video"]; playing: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  const anisotropy = useThree((state) => state.gl.capabilities.getMaxAnisotropy());
  const [strip, setStrip] = useState<Texture | null>(null);
  const [recording, setRecording] = useState<VideoTexture | null>(null);
  const scrollTime = useRef(0);

  useEffect(() => {
    let disposed = false;
    const map = new TextureLoader().load(capture.scroll, (result) => {
      if (disposed) { result.dispose(); return; }
      result.colorSpace = SRGBColorSpace;
      result.anisotropy = Math.min(8, anisotropy);
      const visibleHeight = Math.min(1, result.image.width / (1.6 * result.image.height));
      result.repeat.y = visibleHeight;
      result.offset.y = 1 - visibleHeight;
      setStrip(result);
      invalidate();
    }, undefined, () => {});
    return () => { disposed = true; map.dispose(); };
  }, [anisotropy, capture.scroll, invalidate]);

  useEffect(() => {
    const element = video.current;
    if (!capture.video || !element) return;
    let map: VideoTexture | undefined;
    const load = () => {
      if (map) return;
      map = new VideoTexture(element);
      map.colorSpace = SRGBColorSpace;
      setRecording(map);
      invalidate();
    };
    const failed = () => { map?.dispose(); map = undefined; setRecording(null); invalidate(); };
    element.addEventListener("playing", load);
    element.addEventListener("error", failed);
    return () => {
      element.removeEventListener("playing", load);
      element.removeEventListener("error", failed);
      map?.dispose();
    };
  }, [capture.video, invalidate, video]);

  useEffect(() => {
    const element = video.current;
    if (!capture.video || !element) return;
    let frame = 0;
    const paint = () => { invalidate(); frame = element.requestVideoFrameCallback(paint); };
    const update = () => {
      if (frame) element.cancelVideoFrameCallback(frame);
      if (!playing || document.hidden) {
        element.pause();
        return;
      }
      void element.play().catch(() => {});
      if (typeof element.requestVideoFrameCallback === "function") frame = element.requestVideoFrameCallback(paint);
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      if (frame) element.cancelVideoFrameCallback(frame);
      element.pause();
    };
  }, [capture.video, invalidate, playing, video]);

  useEffect(() => {
    if (!playing || (!strip && !recording)) return;
    if (recording && typeof video.current?.requestVideoFrameCallback === "function") return;
    const timer = window.setInterval(() => { if (!document.hidden) invalidate(); }, 34);
    return () => window.clearInterval(timer);
  }, [invalidate, playing, recording, strip, video]);

  useFrame((_state, delta) => {
    if (!strip || recording || !playing || document.hidden) return;
    scrollTime.current = (scrollTime.current + Math.min(delta, .08)) % 15;
    const time = scrollTime.current;
    const cycle = time < 9 ? MathUtils.clamp((time - 1.2) / 7.8, 0, 1) : MathUtils.clamp((15 - time) / 4.4, 0, 1);
    const ease = .5 - Math.cos(Math.PI * cycle) / 2;
    strip.offset.y = (1 - strip.repeat.y) * (1 - ease);
  });

  const map = recording ?? strip;
  if (!map) return null;
  return <mesh position={[0, 0, 0.11]}><planeGeometry args={[5.27, 3.29375]} /><meshBasicMaterial map={map} toneMapped={false} /></mesh>;
}

function Screen({ texture, title, category, color, compact, preview, video, playing, onReady, onFailure }: Pick<StageScene, "texture" | "title" | "category" | "color" | "compact" | "preview" | "video" | "playing" | "onReady" | "onFailure">) {
  const [image, setImage] = useState<Texture | null>(null);
  const invalidate = useThree((state) => state.invalidate);
  const anisotropy = useThree((state) => state.gl.capabilities.getMaxAnisotropy());
  const chassis = useMemo(() => new RoundedBoxGeometry(5.52, 3.51, 0.21, 2, 0.065), []);
  useEffect(() => () => chassis.dispose(), [chassis]);
  const callbacks = useRef({ onReady, onFailure });
  useEffect(() => { callbacks.current = { onReady, onFailure }; }, [onReady, onFailure]);
  useEffect(() => {
    let closed = false;
    let frame = 0;
    const display = (result: Texture) => {
      if (closed) { result.dispose(); return; }
      result.colorSpace = SRGBColorSpace;
      result.anisotropy = Math.min(compact ? 4 : 8, anisotropy);
      setImage(result);
      invalidate();
      frame = requestAnimationFrame(() => callbacks.current.onReady());
    };
    const map = texture ? new TextureLoader().load(texture, display, undefined, () => { if (!closed) callbacks.current.onFailure(); })
      : makeTitleTexture(title || "", category || "", color);
    if (!texture && map) display(map);
    return () => { closed = true; cancelAnimationFrame(frame); map?.dispose(); };
  }, [anisotropy, category, color, compact, invalidate, texture, title]);
  return (
    <group>
      <mesh position={[0, 0, -0.025]}>
        <primitive object={chassis} attach="geometry" />
        <meshStandardMaterial color="#253141" metalness={0.72} roughness={0.23} />
      </mesh>
      <mesh position={[0, 0, 0.095]}><planeGeometry args={[5.36, 3.35]} /><meshBasicMaterial color="#071219" /></mesh>
      {image && <mesh position={[0, 0, 0.105]}><planeGeometry args={[5.27, 3.29375]} /><meshBasicMaterial map={image} toneMapped={false} /></mesh>}
      {preview && <MonitorPreview key={preview.scroll} capture={preview} video={video} playing={playing} />}
      <mesh position={[0, -1.72, 0.09]}><boxGeometry args={[4.92, 0.014, 0.017]} /><meshBasicMaterial color={color} transparent opacity={0.74} /></mesh>
      <mesh position={[0, -1.91, -0.11]}><boxGeometry args={[0.39, 0.34, 0.21]} /><meshStandardMaterial color="#223b4d" metalness={0.72} roughness={0.25} /></mesh>
      <mesh position={[0, -2.10, -0.08]}><boxGeometry args={[2.38, 0.055, 0.45]} /><meshStandardMaterial color="#293c49" metalness={0.78} roughness={0.28} /></mesh>
    </group>
  );
}

const studioSurface = `
  varying vec2 vSurface;
  void main() {
    vSurface = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const studioWall = `
  varying vec2 vSurface;
  uniform vec3 pigment;
  void main() {
    vec2 space = vSurface - .5;
    float light = exp(-dot(space * vec2(4.9, 3.0), space * vec2(4.9, 3.0)));
    float side = smoothstep(.12, .52, abs(space.x));
    float joints = smoothstep(.46, .498, abs(fract(vSurface.x * 14.) - .5));
    float wash = exp(-pow(abs(vSurface.y - .38) * 7., 2.));
    vec3 wall = mix(vec3(.040, .065, .099), vec3(.012, .021, .037), side);
    wall += vec3(.037, .061, .085) * light + pigment * (wash * light * .028);
    wall -= joints * vec3(.010, .016, .023) * (.35 + .65 * wash);
    gl_FragColor = vec4(wall, 1.);
  }
`;

const studioFloor = `
  varying vec2 vSurface;
  uniform vec3 pigment;
  void main() {
    vec2 tile = vSurface * vec2(21., 23.);
    vec2 seam = abs(fract(tile - .5) - .5);
    vec2 edge = 1. - smoothstep(vec2(.0), fwidth(tile) * 1.3 + .016, seam);
    vec2 p = (vSurface - vec2(.5, .56)) * vec2(1.9, 1.25);
    float pool = exp(-dot(p, p) * 16.);
    float shadow = 1. - smoothstep(.03, .14, length(p * vec2(1., 2.1)));
    vec2 reflection = vec2((abs(p.x) - .28) * 20., p.y * 4.8);
    float rail = exp(-dot(reflection, reflection));
    vec3 floor = vec3(.026, .038, .059) + pool * vec3(.046, .068, .090);
    floor += pigment * (pool * .036 + rail * .056) * (1. - .72 * shadow);
    floor += max(edge.x, edge.y) * vec3(.022, .040, .059) * (.24 + .76 * pool);
    gl_FragColor = vec4(floor, 1.);
  }
`;

function StudioSet({ compact, color }: Pick<StageScene, "compact" | "color">) {
  const pigment = useMemo(() => new Color(color), [color]);
  const pointData = useMemo(() => Float32Array.from({ length: (compact ? 36 : 87) * 3 }, (_, n) => {
    const axes = [7, 4, 5.6];
    return Math.sin(n * 78.233 + 1.77) * axes[n % 3];
  }), [compact]);
  const uniform = useMemo(() => ({ pigment: { value: pigment } }), [pigment]);
  return (
    <>
      <ambientLight color="#acbed7" intensity={0.64} />
      <directionalLight position={[2.3, 4, 5]} color="#e8eff8" intensity={2.8} />
      <pointLight position={[-4, 1.2, 0.4]} color={color} intensity={29} distance={9} />
      <mesh position={[0, 0.6, -3.8]}>
        <planeGeometry args={[24, 11]} />
        <shaderMaterial uniforms={uniform} vertexShader={studioSurface} fragmentShader={studioWall} />
      </mesh>
      <mesh position={[0, -2.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[25, 26]} />
        <shaderMaterial uniforms={uniform} vertexShader={studioSurface} fragmentShader={studioFloor} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 4.25, .25, -2.8]} rotation={[0, -side * .3, 0]}>
          <mesh>
            <boxGeometry args={[1.18, 4.6, .17]} />
            <meshStandardMaterial color="#141d2c" metalness={.48} roughness={.6} />
          </mesh>
          <mesh position={[-side * .49, 0, .10]}>
            <boxGeometry args={[.022, 4.35, .012]} />
            <meshBasicMaterial color={color} transparent opacity={.60} />
          </mesh>
          <mesh position={[side * .48, 0, .10]}>
            <boxGeometry args={[.016, 4.35, .012]} />
            <meshBasicMaterial color="#496276" />
          </mesh>
        </group>
      ))}
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[pointData, 3]} /></bufferGeometry>
        <pointsMaterial color="#acf0ff" size={0.023} transparent opacity={0.35} depthWrite={false} sizeAttenuation />
      </points>
    </>
  );
}

function Rig({ active, compact, host, texture, title, category, color, preview, video, playing, onReady, onFailure }: StageScene) {
  const object = useRef<Group>(null);
  const input = useRef({ x: 0, y: 0, scroll: 0 });
  const frameOffset = useRef(1);
  const slowFrames = useRef(0);
  const { invalidate, gl, camera, setDpr } = useThree();
  const callbacks = useRef({ onReady, onFailure });
  const lastTexture = useRef(texture);
  useEffect(() => { callbacks.current = { onReady, onFailure }; }, [onReady, onFailure]);
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => { event.preventDefault(); callbacks.current.onFailure(); };
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl]);
  useEffect(() => {
    if (!active) return;
    const surface = host.current;
    if (!surface) return;
    const track = (event: PointerEvent) => {
      if (event.pointerType === "touch" && !event.isPrimary) return;
      const box = surface.getBoundingClientRect();
      input.current.x = MathUtils.clamp((event.clientX - box.left) / box.width * 2 - 1, -1, 1);
      input.current.y = MathUtils.clamp((event.clientY - box.top) / box.height * 2 - 1, -1, 1);
      invalidate();
    };
    const neutral = () => { input.current.x = 0; input.current.y = 0; invalidate(); };
    const scroll = () => {
      const box = surface.getBoundingClientRect();
      input.current.scroll = MathUtils.clamp(-box.top / box.height, 0, 1);
      invalidate();
    };
    surface.addEventListener("pointermove", track, { passive: true });
    surface.addEventListener("pointerleave", neutral);
    surface.addEventListener("pointerdown", track, { passive: true });
    surface.addEventListener("pointercancel", neutral);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", scroll);
    scroll();
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", scroll);
      surface.removeEventListener("pointermove", track);
      surface.removeEventListener("pointerleave", neutral);
      surface.removeEventListener("pointerdown", track);
      surface.removeEventListener("pointercancel", neutral);
    };
  }, [active, host, invalidate]);
  useEffect(() => {
    if (lastTexture.current !== texture) { frameOffset.current = 1; lastTexture.current = texture; }
    invalidate();
  }, [invalidate, texture]);
  useFrame((state, elapsed) => {
    if (!active || !object.current || document.visibilityState === "hidden") return;
    const dt = Math.min(Math.max(elapsed, 0.016), 0.12);
    const { x, y, scroll } = input.current;
    frameOffset.current = MathUtils.damp(frameOffset.current, 0, 4.5, dt);
    const pitch = -0.06 + y * 0.13 + scroll * 0.02;
    const yaw = -.11 + x * .20 - frameOffset.current * .46;
    const roll = -.012 + x * 0.07 + scroll * 0.035;
    const z = compact ? 8.15 : 7.36;
    const cameraZ = z - scroll * .12 + frameOffset.current * 0.6;
    const cameraY = .16;
    const group = object.current;
    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 6.2, dt);
    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 6.2, dt);
    group.rotation.z = MathUtils.damp(group.rotation.z, roll, 6.2, dt);
    const shift = 0.32 * frameOffset.current;
    group.position.x = MathUtils.damp(group.position.x, shift, 5.5, dt);
    camera.position.z = MathUtils.damp(camera.position.z, cameraZ, 5.5, dt);
    camera.position.y = MathUtils.damp(camera.position.y, cameraY, 5.5, dt);
    const moving = Math.abs(group.rotation.x - pitch) + Math.abs(group.rotation.y - yaw) + Math.abs(group.rotation.z - roll) +
      Math.abs(camera.position.z - cameraZ) + Math.abs(camera.position.y - cameraY) + Math.abs(group.position.x - shift);
    if (playing || moving > .009) {
      slowFrames.current = elapsed > .055 && elapsed < .42 ? slowFrames.current + 1 : Math.max(0, slowFrames.current - 1);
      const minimum = compact ? .85 : 1;
      if (slowFrames.current >= 9 && state.viewport.dpr > minimum) {
        slowFrames.current = 0;
        setDpr(Math.max(minimum, state.viewport.dpr * .86));
      }
    }
    if (moving > .009 || frameOffset.current > .01) {
      invalidate();
    }
  });
  return (
    <>
      <StudioSet color={color} compact={compact} />
      <group ref={object} scale={compact ? 1.025 : 1.08} position={[0, .14, 0]} rotation={[-.06, -.27, -.02]}>
        <Screen key={texture || title} texture={texture} title={title} category={category} compact={compact} color={color}
          preview={preview} video={video} playing={playing} onReady={onReady} onFailure={onFailure} />
      </group>
    </>
  );
}

export function SpatialRenderer(props: StageScene) {
  return (
    <Canvas camera={{ position: [0, .17, 8.4], fov: 33 }}
      dpr={props.compact ? [0.85, 1.30] : [1, 1.8]}
      gl={{ antialias: !props.compact, alpha: true, powerPreference: "default" }}
      frameloop={props.active ? "demand" : "never"}>
      <Rig {...props} />
    </Canvas>
  );
}
