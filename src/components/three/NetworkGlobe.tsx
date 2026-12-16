"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { heroScroll, pointer } from "@/lib/scroll-store";
import { RADIUS, arcCurve, buildLinks, buildNodes, mulberry32, sphereDots } from "./network-data";
import {
  arcsFrag,
  arcsVert,
  dotsFrag,
  dotsVert,
  haloFrag,
  nodesFrag,
  nodesVert,
  rimFrag,
  rimVert,
} from "./shaders";

const ACCENT = new THREE.Color("#ff3d5c");
const CRIMSON = new THREE.Color("#d41f42");
const MUTED = new THREE.Color("#b7bcc8");

// Uniform objects must stay stable: three.js binds a material's uniforms when its program is
// first built, so a re-created object would silently stop reaching the shader. Only one globe
// is ever mounted, so they live at module scope (and are mutated only inside useFrame).
const u = {
  dots: {
    uPixelRatio: { value: 1 },
    uSize: { value: 2.6 },
    uDissolve: { value: 0 },
    uColor: { value: MUTED },
    uOpacity: { value: 0 },
  },
  nodes: {
    uPixelRatio: { value: 1 },
    uTime: { value: 0 },
    uDissolve: { value: 0 },
    uAccent: { value: ACCENT },
    uOpacity: { value: 0 },
  },
  arcs: {
    uTime: { value: 0 },
    uDissolve: { value: 0 },
    uOpacity: { value: 0 },
    uColor: { value: CRIMSON },
    uHead: { value: new THREE.Color("#ffe3e8") },
  },
  rim: { uColor: { value: CRIMSON }, uOpacity: { value: 0 } },
  halo: { uColor: { value: CRIMSON }, uOpacity: { value: 0 } },
};

function Network() {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);

  const dots = useMemo(() => {
    const { pos, rand } = sphereDots(2400);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
    return g;
  }, []);

  const { nodeGeo, arcGeo } = useMemo(() => {
    const nodes = buildNodes();
    const rng = mulberry32(11);
    const ng = new THREE.BufferGeometry();
    ng.setAttribute("position", new THREE.Float32BufferAttribute(nodes.flatMap((n) => n.p.toArray()), 3));
    ng.setAttribute("aSize", new THREE.Float32BufferAttribute(nodes.map((n) => (n.hub ? 34 : 17)), 1));
    ng.setAttribute("aPhase", new THREE.Float32BufferAttribute(nodes.map(() => rng()), 1));
    ng.setAttribute("aHub", new THREE.Float32BufferAttribute(nodes.map((n) => (n.hub ? 1 : 0)), 1));

    const tubes = buildLinks(nodes).map(([a, b]) => {
      const tube = new THREE.TubeGeometry(arcCurve(nodes[a].p, nodes[b].p), 64, 0.0055, 4, false);
      const count = tube.attributes.position.count;
      const seed = rng();
      const speed = 0.12 + rng() * 0.16;
      tube.setAttribute("aSeed", new THREE.Float32BufferAttribute(new Array(count).fill(seed), 1));
      tube.setAttribute("aSpeed", new THREE.Float32BufferAttribute(new Array(count).fill(speed), 1));
      tube.deleteAttribute("normal");
      return tube;
    });
    const merged = mergeGeometries(tubes);
    tubes.forEach((t) => t.dispose());
    return { nodeGeo: ng, arcGeo: merged };
  }, []);

  useEffect(
    () => () => {
      dots.dispose();
      nodeGeo.dispose();
      arcGeo.dispose();
    },
    [dots, nodeGeo, arcGeo],
  );

  const intro = useRef(0);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const p = heroScroll.progress;
    intro.current = Math.min(1, t / 1.8);
    const introE = 1 - Math.pow(1 - intro.current, 3);

    if (spin.current) spin.current.rotation.y += dt * 0.055;
    if (group.current) {
      const g = group.current;
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.38 + pointer.y * 0.16, 0.04);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -0.18 + pointer.x * -0.06, 0.04);
      g.position.x = THREE.MathUtils.lerp(g.position.x, pointer.x * 0.12, 0.04);
      const s = (0.86 + introE * 0.14) * (1 + p * 0.85);
      g.scale.setScalar(s);
    }
    state.camera.position.z = 7.4 - p * 2.6;

    const pr = state.viewport.dpr;
    u.dots.uPixelRatio.value = pr;
    u.nodes.uPixelRatio.value = pr;

    const fade = introE * (1 - THREE.MathUtils.smoothstep(p, 0.25, 0.95));
    const dissolve = THREE.MathUtils.smoothstep(p, 0.05, 1) * 1.2;
    u.dots.uOpacity.value = fade;
    u.dots.uDissolve.value = dissolve;
    u.nodes.uOpacity.value = fade;
    u.nodes.uTime.value = t;
    u.nodes.uDissolve.value = dissolve;
    u.arcs.uOpacity.value = fade;
    u.arcs.uTime.value = t;
    u.arcs.uDissolve.value = dissolve;
    u.rim.uOpacity.value = fade * (1 - dissolve * 0.8);
    u.halo.uOpacity.value = fade;
  });

  return (
    <group ref={group}>
      <mesh scale={RADIUS * 1.22} renderOrder={0}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial
          vertexShader={rimVert}
          fragmentShader={haloFrag}
          uniforms={u.halo}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <group ref={spin}>
        <mesh scale={RADIUS * 0.985} renderOrder={1}>
          <sphereGeometry args={[1, 64, 64]} />
          <shaderMaterial vertexShader={rimVert} fragmentShader={rimFrag} uniforms={u.rim} transparent depthWrite={false} />
        </mesh>
        <points geometry={dots} renderOrder={2}>
          <shaderMaterial vertexShader={dotsVert} fragmentShader={dotsFrag} uniforms={u.dots} transparent depthWrite={false} />
        </points>
        <mesh geometry={arcGeo} renderOrder={3}>
          <shaderMaterial
            vertexShader={arcsVert}
            fragmentShader={arcsFrag}
            uniforms={u.arcs}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <points geometry={nodeGeo} renderOrder={4}>
          <shaderMaterial
            vertexShader={nodesVert}
            fragmentShader={nodesFrag}
            uniforms={u.nodes}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}

/** Stops rendering entirely once the hero has been pushed off-screen. */
function LoopController() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    let current: "always" | "never" = "always";
    return heroScroll.subscribe((p) => {
      const want = p >= 0.995 ? "never" : "always";
      if (want !== current) {
        current = want;
        setFrameloop(want);
      }
    });
  }, [setFrameloop]);
  return null;
}

export default function NetworkGlobe({ onReady }: { onReady?: () => void }) {
  const [dpr, setDpr] = useState<number | [number, number]>([1, 1.75]);
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 7.4], fov: 38, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      aria-hidden
      style={{ pointerEvents: "none" }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr([1, 1.75])} onFallback={() => setDpr(1)} />
      <LoopController />
      <Network />
    </Canvas>
  );
}
