"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { BufferGeometry, Float32BufferAttribute, MathUtils, Vector2, type Group, type MeshStandardMaterial } from "three";

type SceneProps = {
  active: boolean;
  target: RefObject<HTMLDivElement | null>;
  onReady: () => void;
  onFailure: () => void;
};

function ribbon(turn: number, radius: number, width: number, start: number, length: number) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const segments = 116;
  const profile = [[-1, -0.65], [-0.94, -1], [0.94, -1], [1, -0.65], [1, 0.65], [0.94, 1], [-0.94, 1], [-1, 0.65]];
  for (let i = 0; i <= segments; i++) {
    const t = start + i / segments * length;
    const curve = radius + 0.13 * Math.sin(3 * t + turn);
    const twist = 1.18 * Math.sin(t + turn) + 0.33;
    for (const [side, depth] of profile) {
      const offset = side * width;
      const thickness = depth * 0.037;
      const distance = curve + offset * Math.cos(twist) + thickness * Math.sin(twist);
      positions.push(
        Math.cos(t) * distance,
        Math.sin(t) * distance * 1.1,
        offset * Math.sin(twist) + thickness * Math.cos(twist) + 0.23 * Math.sin(2 * t + turn),
      );
      uvs.push(i / segments, (side + 1) / 2);
    }
    if (i === 0) continue;
    for (let face = 0; face < profile.length; face++) {
      const a = (i - 1) * profile.length + face;
      const b = (i - 1) * profile.length + (face + 1) % profile.length;
      const c = b + profile.length;
      const d = a + profile.length;
      indices.push(a, c, b, a, d, c);
    }
  }
  const end = segments * profile.length;
  for (let face = 1; face < profile.length - 1; face++) {
    indices.push(0, face + 1, face, end, end + face, end + face + 1);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const brushedMetal: MeshStandardMaterial["onBeforeCompile"] = (shader) => {
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec2 vRibbonUv;")
    .replace("#include <uv_vertex>", "#include <uv_vertex>\nvRibbonUv = uv;");
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", "#include <common>\nvarying vec2 vRibbonUv;")
    .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      float pitch = vRibbonUv.y * 34.5575;
      float groove = pow(0.5 + 0.5 * cos(pitch), 10.0);
      float grain = sin(vRibbonUv.y * 882.0 + vRibbonUv.x * 1.8);
      roughnessFactor = clamp(roughnessFactor + groove * 0.14 + grain * 0.025, 0.02, 1.0);
      diffuseColor.rgb *= 1.0 - groove * 0.25;
    `)
    .replace("#include <opaque_fragment>", `
      vec3 reflection = reflect(-normalize(vViewPosition), normal);
      float stripe = (reflection.y - 0.34) * 3.4;
      float panel = exp(-stripe * stripe) * smoothstep(-0.7, 0.7, reflection.x);
      float rim = pow(max(dot(reflection, normalize(vec3(-0.7, 0.05, 0.72))), 0.0), 12.0);
      float floorLight = smoothstep(0.1, 0.95, -reflection.y);
      vec3 studio = vec3(0.095, 0.13, 0.18) + panel * vec3(0.82, 0.9, 1.0)
        + rim * vec3(0.13, 0.57, 0.79) + floorLight * vec3(0.04, 0.08, 0.13);
      outgoingLight += studio * diffuseColor.rgb * (0.92 - 0.16 * roughnessFactor);
      #include <opaque_fragment>
    `);
};

function Lighting({ onReady, onFailure }: Pick<SceneProps, "onReady" | "onFailure">) {
  const { gl } = useThree();
  const callbacks = useRef({ onReady, onFailure });
  useEffect(() => { callbacks.current = { onReady, onFailure }; }, [onReady, onFailure]);

  useEffect(() => {
    const handle = requestAnimationFrame(() => callbacks.current.onReady());
    const contextLost = (event: Event) => {
      event.preventDefault();
      callbacks.current.onFailure();
    };
    gl.domElement.addEventListener("webglcontextlost", contextLost);
    return () => {
      cancelAnimationFrame(handle);
      gl.domElement.removeEventListener("webglcontextlost", contextLost);
    };
  }, [gl]);

  return <><directionalLight position={[3, 4, 5]} color="#dce9ff" intensity={2.2} /><pointLight position={[-3, -1, 3]} color="#42cdff" intensity={17} /><pointLight position={[2, -2, -2]} color="#448dba" intensity={10} /></>;
}

function ObjectModel({ target }: Pick<SceneProps, "target">) {
  const group = useRef<Group>(null);
  const pointer = useMemo(() => new Vector2(), []);
  const budget = useRef({ slow: 0, scale: 1 });
  const invalidate = useThree((state) => state.invalidate);
  const setDpr = useThree((state) => state.setDpr);
  const geometry = useMemo(() => [
    ribbon(0.15, 1.52, 0.27, 0.37, 5.47),
    ribbon(1.65, 1.08, 0.16, -1.09, 5.35),
    ribbon(2.08, 1.75, 0.055, 1.1, 3.64),
  ], []);

  useEffect(() => {
    const node = target.current;
    const move = (event: PointerEvent) => {
      if (!node) return;
      const bounds = node.getBoundingClientRect();
      pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
      invalidate();
    };
    const reset = () => { pointer.set(0, 0); invalidate(); };
    node?.addEventListener("pointermove", move, { passive: true });
    node?.addEventListener("pointerleave", reset);
    return () => {
      node?.removeEventListener("pointermove", move);
      node?.removeEventListener("pointerleave", reset);
    };
  }, [invalidate, pointer, target]);

  useEffect(() => () => geometry.forEach((piece) => piece.dispose()), [geometry]);

  useFrame((_state, delta) => {
    if (!group.current) return;
    const rotation = group.current.rotation;
    const targetX = 0.32 + pointer.y * 0.3;
    const targetY = -0.5 + pointer.x * 0.65;
    const easingDelta = Math.min(delta, 0.16);
    rotation.x = MathUtils.damp(rotation.x, targetX, 5.2, easingDelta);
    rotation.y = MathUtils.damp(rotation.y, targetY, 5.2, easingDelta);
    rotation.z = MathUtils.damp(rotation.z, -0.23 + pointer.x * 0.1, 5.2, easingDelta);
    const unsettled = Math.abs(rotation.x - targetX) + Math.abs(rotation.y - targetY) > 0.005;
    if (!unsettled) return;
    if (delta > 0.042 && delta < 0.5) {
      budget.current.slow += 1;
      if (budget.current.slow >= 4 && budget.current.scale > 0.6) {
        budget.current.scale -= 0.2;
        budget.current.slow = 0;
        setDpr(budget.current.scale);
      }
    } else {
      budget.current.slow = Math.max(0, budget.current.slow - 1);
    }
    invalidate();
  });

  return (
    <group ref={group} rotation={[0.32, -0.5, -0.23]}>
      {geometry.map((piece, index) => (
        <mesh key={index} geometry={piece}>
          <meshStandardMaterial color={index === 2 ? "#65c5e2" : "#b2c3d6"} metalness={0.91} roughness={index === 1 ? 0.28 : 0.19} onBeforeCompile={brushedMetal} />
        </mesh>
      ))}
    </group>
  );
}

function Dust() {
  const coordinates = useMemo(() => Float32Array.from({ length: 210 }, (_, index) => Math.sin(index * 78.213) * (index % 3 === 2 ? 2.4 : 4.2)), []);
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[coordinates, 3]} /></bufferGeometry><pointsMaterial color="#a9ddf4" size={0.018} transparent opacity={0.4} depthWrite={false} /></points>;
}

export function Sculpture(props: SceneProps) {
  return (
    <Canvas camera={{ position: [0, 0, 6.3], fov: 43 }} dpr={[0.85, 1.35]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} frameloop={props.active ? "demand" : "never"}>
      <Lighting onReady={props.onReady} onFailure={props.onFailure} />
      <Dust />
      <ObjectModel target={props.target} />
    </Canvas>
  );
}
