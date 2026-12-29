"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  AdditiveBlending, Color, ExtrudeGeometry, MathUtils, Matrix4, Path, Shape, type Group,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { monitorSize } from "@/project-previews";

type StageScene = {
  host: RefObject<HTMLDivElement | null>;
  active: boolean;
  compact: boolean;
  display: RefObject<HTMLDivElement | null>;
  color: string;
  onReady: () => void;
  onFailure: () => void;
};

const screenWidth = 5.27;
const screenHeight = 3.29375;
const screenDepth = .105;

function apertureFace(width: number, height: number, border: number) {
  const corners = (inset: number): [number, number][] => {
    const x = width - inset;
    const y = height - inset;
    const slope = .82 - inset * .58;
    return [[-x + slope, y], [x - slope, y], [x, y - slope], [x, -y + slope], [x - slope, -y], [-x + slope, -y], [-x, -y + slope], [-x, y - slope]];
  };
  const trace = (path: Path, points: [number, number][]) => {
    path.moveTo(...points[0]);
    for (const point of points.slice(1)) path.lineTo(...point);
    path.closePath();
  };
  const shape = new Shape();
  const opening = new Path();
  trace(shape, corners(0));
  trace(opening, corners(border).reverse());
  shape.holes.push(opening);
  return shape;
}

function StudioApertures({ color }: { color: string }) {
  const housing = useMemo(() => new ExtrudeGeometry(apertureFace(4.55, 2.62, .28), {
      depth: .18, bevelEnabled: true, bevelThickness: .032, bevelSize: .028, bevelSegments: 1, steps: 1,
  }), []);
  const lights = useMemo(() => [1, .70, .46].map((level) => ({
    pigment: { value: new Color(color) }, level: { value: level },
  })), [color]);
  useEffect(() => () => housing.dispose(), [housing]);

  return (
    <>
      {[-1.32, -2.44, -3.56].map((depth, index) => (
        <group key={depth} position={[0, .37 - index * .15, depth]} scale={1 - index * .095}>
          <mesh>
            <primitive object={housing} attach="geometry" />
            <meshStandardMaterial color="#304258" metalness={.67} roughness={.30} />
          </mesh>
          <mesh position-z={.221}>
            <planeGeometry args={[10.1, 5.95]} />
            <shaderMaterial uniforms={lights[index]} vertexShader={studioSurface} fragmentShader={apertureLight}
              transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -2.13, -.1]} scale={[1, 1, .64]}>
        <cylinderGeometry args={[3.05, 3.16, .104, 48]} />
        <meshStandardMaterial color="#1c2a3b" metalness={.66} roughness={.33} />
      </mesh>
      <mesh position={[0, -2.073, -.1]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, .64, 1]}>
        <circleGeometry args={[3.043, 56]} />
        <shaderMaterial uniforms={lights[0]} vertexShader={studioSurface} fragmentShader={platformLight}
          transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
      </mesh>
    </>
  );
}

function Monitor({ color }: { color: string }) {
  const chassis = useMemo(() => new RoundedBoxGeometry(5.52, 3.51, .21, 2, .065), []);
  const light = useMemo(() => ({ pigment: { value: new Color(color) } }), [color]);
  useEffect(() => () => chassis.dispose(), [chassis]);
  return (
    <group>
      <mesh position={[0, 0, -.025]}>
        <primitive object={chassis} attach="geometry" />
        <meshStandardMaterial color="#263646" metalness={.76} roughness={.25} />
      </mesh>
      <mesh position={[0, 0, .095]}>
        <planeGeometry args={[5.36, 3.35]} />
        <meshBasicMaterial color="#071219" />
      </mesh>
      <mesh position={[0, -1.71, .102]}>
        <planeGeometry args={[5.23, .20]} />
        <shaderMaterial uniforms={light} vertexShader={studioSurface} fragmentShader={monitorLight}
          transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.91, -.11]}>
        <boxGeometry args={[.39, .34, .21]} />
        <meshStandardMaterial color="#223b4d" metalness={.72} roughness={.25} />
      </mesh>
      <mesh position={[0, -2.10, -.08]}>
        <boxGeometry args={[2.38, .055, .45]} />
        <meshStandardMaterial color="#293c49" metalness={.78} roughness={.28} />
      </mesh>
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

const apertureLight = `
  varying vec2 vSurface;
  uniform vec3 pigment;
  uniform float level;

  void main() {
    vec2 p = abs((vSurface - .5) * vec2(10.1, 5.95));
    float edge = max(max(p.x - 4.34, p.y - 2.41), (p.x + p.y - 5.93) * .7071);
    float gap = abs(edge);
    float pixel = max(fwidth(edge), .007);
    if (gap > .54) discard;
    float core = 1. - smoothstep(.009, .022 + pixel * .6, gap);
    float innerGlow = exp(-gap * 16.);
    float outerGlow = exp(-gap * 5.2) * (1. - smoothstep(.44, .54, gap));
    vec2 elbow = (p - vec2(3.91, 2.12)) * vec2(1.65, 1.6);
    float corner = exp(-dot(elbow, elbow));
    float metalEdge = 1. - smoothstep(.008, .02 + pixel, abs(edge - .225));
    float intensity = core * (.82 + .16 * corner) + innerGlow * .25 + outerGlow * (.11 + .19 * corner) + metalEdge * .13;
    vec3 light = mix(pigment, vec3(.84, .94, 1.), core * .63 + metalEdge * .18);
    gl_FragColor = vec4(light, min(intensity * level, 1.));
    #include <colorspace_fragment>
  }
`;

const platformLight = `
  varying vec2 vSurface;
  uniform vec3 pigment;

  void main() {
    vec2 p = (vSurface - .5) * 6.086;
    float r = length(p);
    float ringDistance = abs(r - 2.91);
    float pixel = fwidth(r);
    float ring = 1. - smoothstep(.012, .027 + pixel * .6, ringDistance);
    float trace = 1. - smoothstep(.008, .019 + pixel, abs(r - 2.72));
    float underglow = exp(-ringDistance * 8.);
    float reflection = exp(-pow((abs(p.x) - 2.14) * 2.5, 2.) - pow((p.y + .45) * .82, 2.));
    vec3 light = mix(pigment, vec3(.81, .93, 1.), ring * .58 + trace * .16);
    gl_FragColor = vec4(light, min(ring * .82 + underglow * .18 + trace * .10 + reflection * .12, 1.));
    #include <colorspace_fragment>
  }
`;

const monitorLight = `
  varying vec2 vSurface;
  uniform vec3 pigment;

  void main() {
    float seam = abs(vSurface.y - .5);
    float core = 1. - smoothstep(.025, .073 + fwidth(seam) * .45, seam);
    float ends = 1. - smoothstep(.43, .50, abs(vSurface.x - .5));
    float halo = exp(-seam * 10.);
    gl_FragColor = vec4(mix(pigment, vec3(.81, .93, 1.), core * .68), ends * (core * .83 + halo * .23));
    #include <colorspace_fragment>
  }
`;

const studioWall = `
  varying vec2 vSurface;
  uniform vec3 pigment;
  void main() {
    vec2 space = vSurface - .5;
    float light = exp(-dot(space * vec2(4.9, 3.0), space * vec2(4.9, 3.0)));
    float side = smoothstep(.12, .52, abs(space.x));
    float joints = smoothstep(.44, .499, abs(fract(vSurface.x * 19.) - .5));
    float wash = exp(-pow(abs(vSurface.y - .32) * 8., 2.));
    float lightBay = exp(-pow((abs(space.x) - .165) * 15., 2.)) * wash;
    vec3 wall = mix(vec3(.038, .060, .089), vec3(.015, .024, .038), side);
    wall += vec3(.044, .063, .089) * light + pigment * (wash * light * .065 + lightBay * .19);
    wall -= joints * vec3(.010, .016, .023) * (.4 + .6 * wash);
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
    vec2 world = (vSurface - .5) * vec2(25., -26.);
    float railDistance = abs(abs(world.x) - (3.92 + .13 * world.y));
    float streak = exp(-railDistance * 6.5 - abs(world.y + .9) * .37);
    float spill = exp(-railDistance * 2.8 - abs(world.y + 1.25) * .47);
    vec3 floor = vec3(.026, .038, .059) + pool * vec3(.046, .068, .090);
    floor += pigment * (pool * .049 + spill * .14) * (1. - .72 * shadow);
    floor += mix(pigment, vec3(.35, .58, .78), .35) * (streak * .24);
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
      <directionalLight position={[3, -1, -4]} color="#84baff" intensity={1.4} />
      <pointLight position={[-4, 1.2, 0.4]} color={color} intensity={38} distance={9} />
      <mesh position={[0, 0.6, -3.8]}>
        <planeGeometry args={[24, 11]} />
        <shaderMaterial uniforms={uniform} vertexShader={studioSurface} fragmentShader={studioWall} />
      </mesh>
      <mesh position={[0, -2.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[25, 26]} />
        <shaderMaterial uniforms={uniform} vertexShader={studioSurface} fragmentShader={studioFloor} />
      </mesh>
      <StudioApertures color={color} />
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[pointData, 3]} /></bufferGeometry>
        <pointsMaterial color="#acf0ff" size={0.023} transparent opacity={0.35} depthWrite={false} sizeAttenuation />
      </points>
    </>
  );
}

function Rig({ active, compact, host, display, color, onReady, onFailure }: StageScene) {
  const object = useRef<Group>(null);
  const input = useRef({ x: 0, y: 0, scroll: 0 });
  const slowFrames = useRef(0);
  const { invalidate, gl, camera, setDpr } = useThree();
  const callbacks = useRef({ onReady, onFailure });
  const projected = useRef(false);
  const projection = useMemo(() => {
    const size = monitorSize(compact);
    return {
      local: new Matrix4()
        .makeScale(screenWidth / size.width, -screenHeight / size.height, 1)
        .setPosition(-screenWidth / 2, screenHeight / 2, screenDepth),
      viewport: new Matrix4(),
      css: new Matrix4(),
    };
  }, [compact]);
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
  useFrame((state, elapsed) => {
    if (!active || !object.current || document.visibilityState === "hidden") return;
    const dt = Math.min(elapsed || 1 / 60, .18);
    const { x, y, scroll } = input.current;
    const pitch = -0.06 + y * 0.13 + scroll * 0.02;
    const yaw = -.11 + x * .20;
    const roll = -.012 + x * 0.07 + scroll * 0.035;
    const z = compact ? 8.15 : 7.36;
    const cameraZ = z - scroll * .12;
    const cameraY = .16;
    const group = object.current;
    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 6.2, dt);
    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 6.2, dt);
    group.rotation.z = MathUtils.damp(group.rotation.z, roll, 6.2, dt);
    camera.position.z = MathUtils.damp(camera.position.z, cameraZ, 5.5, dt);
    camera.position.y = MathUtils.damp(camera.position.y, cameraY, 5.5, dt);
    const moving = Math.abs(group.rotation.x - pitch) + Math.abs(group.rotation.y - yaw) + Math.abs(group.rotation.z - roll) +
      Math.abs(camera.position.z - cameraZ) + Math.abs(camera.position.y - cameraY);
    if (display.current) {
      const { width, height } = state.size;
      group.updateWorldMatrix(true, false);
      camera.updateMatrixWorld();
      // Convert the screen plane from local pixels to clip space, then to the canvas's CSS pixels.
      projection.viewport.set(
        width / 2, 0, 0, width / 2,
        0, -height / 2, 0, height / 2,
        0, 0, 1, 0,
        0, 0, 0, 1,
      );
      projection.css.copy(projection.viewport)
        .multiply(camera.projectionMatrix)
        .multiply(camera.matrixWorldInverse)
        .multiply(group.matrixWorld)
        .multiply(projection.local);
      display.current.style.transform = "matrix3d(" + projection.css.elements.join(",") + ")";
      if (!projected.current) {
        projected.current = true;
        callbacks.current.onReady();
      }
    }
    if (moving > .009) {
      slowFrames.current = elapsed > .055 && elapsed < .42 ? slowFrames.current + 1 : Math.max(0, slowFrames.current - 1);
      const minimum = compact ? .85 : 1;
      if (slowFrames.current >= 9 && state.viewport.dpr > minimum) {
        slowFrames.current = 0;
        setDpr(Math.max(minimum, state.viewport.dpr * .86));
      }
    }
    if (moving > .009) {
      invalidate();
    }
  });
  return (
    <>
      <StudioSet color={color} compact={compact} />
      <group ref={object} scale={compact ? 1.025 : 1.08} position={[0, .14, 0]} rotation={[-.06, -.11, -.012]}>
        <Monitor color={color} />
      </group>
    </>
  );
}

export function SpatialRenderer(props: StageScene) {
  const camera = useMemo(() => ({ position: [0, .16, props.compact ? 8.15 : 7.36] as [number, number, number], fov: 33 }), [props.compact]);
  return (
    <Canvas camera={camera}
      dpr={props.compact ? [0.85, 1.30] : [1, 1.8]}
      gl={{ antialias: !props.compact, alpha: true, powerPreference: "default" }}
      frameloop={props.active ? "demand" : "never"}>
      <Rig {...props} />
    </Canvas>
  );
}
