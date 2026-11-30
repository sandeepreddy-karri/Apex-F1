"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export type ViewKey = "front" | "side" | "rear" | "wing" | "wheels" | "cockpit" | "aero";

export const VIEWS: Record<ViewKey, { label: string; pos: [number, number, number]; look: [number, number, number] }> = {
  aero: { label: "Aero bodywork", pos: [-3.2, 3.2, 5.2], look: [0, 0.4, 0] },
  front: { label: "Front", pos: [7, 1.3, 0.4], look: [0, 0.5, 0] },
  side: { label: "Side profile", pos: [0.4, 1.1, 7], look: [0, 0.5, 0] },
  rear: { label: "Rear", pos: [-7, 1.5, 0.4], look: [0, 0.6, 0] },
  wing: { label: "Front wing", pos: [4.6, 0.7, 2.2], look: [2.5, 0.2, 0] },
  wheels: { label: "Wheels & tyres", pos: [3.2, 0.6, 3.2], look: [1.55, 0.4, 0.8] },
  cockpit: { label: "Cockpit", pos: [-1.2, 1.9, 2.0], look: [0.6, 0.75, 0] },
};

export type Hotspot = { id: string; label: string; pos: [number, number, number]; text: string };

export const HOTSPOTS: Hotspot[] = [
  { id: "front-wing", label: "Front wing", pos: [2.6, 0.25, 0.6], text: "The first part of the car to meet the air. It generates downforce and carefully shapes the airflow for the entire car behind it." },
  { id: "halo", label: "Halo", pos: [0.65, 1.05, 0], text: "A titanium safety structure above the cockpit, introduced in 2018. It can withstand enormous loads and has protected drivers in serious accidents." },
  { id: "rear-wing", label: "Rear wing & DRS", pos: [-2.25, 1.15, 0.4], text: "Produces downforce at the rear. On some cars, an adjustable flap (DRS) can reduce drag on designated straights to help overtaking." },
  { id: "tyres", label: "Tyres", pos: [1.55, 0.75, 0.9], text: "Pirelli supplies the tyres. Different compounds trade off grip and durability, which drives pit-stop strategy." },
  { id: "suspension", label: "Suspension", pos: [1.25, 0.5, 0.6], text: "Pushrod/pullrod suspension keeps the tyres in contact with the track and holds the car at the right ride height for the aerodynamics." },
  { id: "floor", label: "Floor & diffuser", pos: [-0.8, 0.12, 0.75], text: "In ground-effect cars, the floor's tunnels create a big share of the downforce by accelerating air beneath the car." },
];

function Wheel({ pos, r, w }: { pos: [number, number, number]; r: number; w: number }) {
  return (
    <group position={pos}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[r, r, w, 32]} />
        <meshStandardMaterial color="#0d0d0f" roughness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, Math.sign(pos[2]) * (w / 2 + 0.005)]}>
        <cylinderGeometry args={[r * 0.55, r * 0.55, 0.02, 24]} />
        <meshStandardMaterial color="#2a2a30" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r * 0.97, 0.012, 8, 40]} />
        <meshStandardMaterial color="#ffd800" emissive="#ffd800" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Car({ color, tilt }: { color: string; tilt: boolean }) {
  const group = useRef<THREE.Group>(null);
  const body = useMemo(() => new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.3 }), [color]);
  const carbon = useMemo(() => new THREE.MeshStandardMaterial({ color: "#111114", metalness: 0.6, roughness: 0.35 }), []);
  const white = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e8e8ee", metalness: 0.3, roughness: 0.4 }), []);

  useFrame((state, dt) => {
    if (!group.current) return;
    const ty = tilt ? state.pointer.x * 0.35 : 0;
    const tx = tilt ? -state.pointer.y * 0.06 : 0;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, ty, 4, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, tx, 4, dt);
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* floor */}
      <mesh position={[0, 0.16, 0]} material={carbon}>
        <boxGeometry args={[4.3, 0.06, 1.5]} />
      </mesh>
      {/* main body */}
      <mesh position={[0.2, 0.52, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.85, 1, 0.9]} material={body}>
        <capsuleGeometry args={[0.28, 2.1, 8, 24]} />
      </mesh>
      {/* nose */}
      <mesh position={[2.0, 0.38, 0]} rotation={[0, 0, -Math.PI / 2]} material={body}>
        <coneGeometry args={[0.2, 1.3, 20]} />
      </mesh>
      {/* sidepods */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[-0.25, 0.4, s * 0.58]} material={body}>
          <boxGeometry args={[1.5, 0.34, 0.46]} />
        </mesh>
      ))}
      {/* engine cover + airbox */}
      <mesh position={[-1.05, 0.72, 0]} rotation={[0, 0, -0.1]} material={body}>
        <boxGeometry args={[1.5, 0.34, 0.36]} />
      </mesh>
      <mesh position={[-0.2, 0.98, 0]} material={carbon}>
        <boxGeometry args={[0.3, 0.26, 0.3]} />
      </mesh>
      {/* driver helmet + halo */}
      <mesh position={[0.4, 0.84, 0]} material={white}>
        <sphereGeometry args={[0.14, 20, 20]} />
      </mesh>
      <mesh position={[0.62, 0.88, 0]} rotation={[0, Math.PI / 2, 0]} material={carbon}>
        <torusGeometry args={[0.26, 0.028, 8, 28, Math.PI]} />
      </mesh>
      <mesh position={[0.9, 0.78, 0]} rotation={[0, 0, 0.5]} material={carbon}>
        <cylinderGeometry args={[0.022, 0.022, 0.3, 8]} />
      </mesh>
      {/* steering wheel */}
      <mesh position={[1.05, 0.7, 0]} rotation={[0, 0, 0.9]} material={carbon}>
        <boxGeometry args={[0.04, 0.12, 0.3]} />
      </mesh>
      {/* front wing */}
      <mesh position={[2.55, 0.14, 0]} material={white}>
        <boxGeometry args={[0.55, 0.035, 1.55]} />
      </mesh>
      <mesh position={[2.66, 0.2, 0]} material={body}>
        <boxGeometry args={[0.35, 0.03, 1.45]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[2.58, 0.24, s * 0.78]} material={body}>
          <boxGeometry args={[0.6, 0.24, 0.035]} />
        </mesh>
      ))}
      {/* rear wing */}
      <mesh position={[-2.2, 0.98, 0]} material={white}>
        <boxGeometry args={[0.5, 0.04, 1.15]} />
      </mesh>
      <mesh position={[-2.2, 1.18, 0]} material={body}>
        <boxGeometry args={[0.4, 0.04, 1.15]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[-2.2, 0.85, s * 0.58]} material={carbon}>
          <boxGeometry args={[0.6, 0.55, 0.035]} />
        </mesh>
      ))}
      <mesh position={[-2.1, 0.7, 0]} material={carbon}>
        <boxGeometry args={[0.08, 0.5, 0.06]} />
      </mesh>
      {/* suspension arms */}
      {[-1, 1].flatMap((s) =>
        [1.55, -1.55].map((x) => (
          <mesh key={`${s}${x}`} position={[x, 0.42, s * 0.55]} rotation={[s * 1.1, 0, 0]} material={carbon}>
            <cylinderGeometry args={[0.018, 0.018, 0.75, 6]} />
          </mesh>
        )),
      )}
      {/* wheels */}
      <Wheel pos={[1.55, 0.36, 0.88]} r={0.36} w={0.4} />
      <Wheel pos={[1.55, 0.36, -0.88]} r={0.36} w={0.4} />
      <Wheel pos={[-1.55, 0.4, 0.92]} r={0.4} w={0.5} />
      <Wheel pos={[-1.55, 0.4, -0.92]} r={0.4} w={0.5} />
    </group>
  );
}

/* eslint-disable react-hooks/immutability */
function CameraRig({ view }: { view: ViewKey }) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(...VIEWS.aero.look));
  useFrame((_, dt) => {
    const v = VIEWS[view];
    camera.position.x = THREE.MathUtils.damp(camera.position.x, v.pos[0], 2.8, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, v.pos[1], 2.8, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, v.pos[2], 2.8, dt);
    look.current.x = THREE.MathUtils.damp(look.current.x, v.look[0], 2.8, dt);
    look.current.y = THREE.MathUtils.damp(look.current.y, v.look[1], 2.8, dt);
    look.current.z = THREE.MathUtils.damp(look.current.z, v.look[2], 2.8, dt);
    camera.lookAt(look.current);
  });
  return null;
}

/* eslint-enable react-hooks/immutability */
export default function CarScene3D({
  view,
  color = "#e10600",
  active,
  onHotspot,
  tilt = true,
}: {
  view: ViewKey;
  color?: string;
  active: string | null;
  onHotspot: (id: string | null) => void;
  tilt?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: VIEWS.aero.pos, fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-label="Interactive 3D stylised Formula 1 car"
    >
      <color attach="background" args={["#08080c"]} />
      <fog attach="fog" args={["#08080c", 9, 22]} />
      <hemisphereLight args={["#bcd0ff", "#150a0a", 0.9]} />
      <directionalLight position={[5, 6, 4]} intensity={2.2} />
      <spotLight position={[-6, 5, -4]} angle={0.5} penumbra={1} intensity={90} color="#ff2a1a" />
      <pointLight position={[3, 1, -4]} intensity={20} color="#38f5d0" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color="#0c0c11" metalness={0.5} roughness={0.55} />
      </mesh>
      <gridHelper args={[28, 56, "#e10600", "#1b1b22"]} position={[0, 0.002, 0]} />

      <Car color={color} tilt={tilt} />
      <CameraRig view={view} />

      {HOTSPOTS.map((h) => (
        <Html key={h.id} position={h.pos} center zIndexRange={[20, 0]}>
          <button
            onMouseEnter={() => onHotspot(h.id)}
            onMouseLeave={() => onHotspot(null)}
            onFocus={() => onHotspot(h.id)}
            onBlur={() => onHotspot(null)}
            onClick={() => onHotspot(active === h.id ? null : h.id)}
            aria-label={`${h.label}: ${h.text}`}
            className="group relative flex h-6 w-6 items-center justify-center"
          >
            <span className="absolute h-6 w-6 animate-ping rounded-full bg-f1red/60" />
            <span className={`relative h-3 w-3 rounded-full border-2 border-white ${active === h.id ? "bg-white" : "bg-f1red"}`} />
            <span
              className={`pointer-events-none absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/80 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-widest text-white transition-opacity ${
                active === h.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              {h.label}
            </span>
          </button>
        </Html>
      ))}
    </Canvas>
  );
}
