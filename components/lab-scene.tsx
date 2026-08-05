"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";
import { useLabStore } from "@/store/lab-store";
import * as THREE from "three";

const cable = (from: [number, number, number], to: [number, number, number], color: string) => new THREE.CatmullRomCurve3([new THREE.Vector3(...from), new THREE.Vector3((from[0] + to[0]) / 2, 0.22, (from[2] + to[2]) / 2), new THREE.Vector3(...to)]);
function Wire({ from, to, color, live }: { from: [number, number, number]; to: [number, number, number]; color: string; live: boolean }) {
  const geometry = new THREE.TubeGeometry(cable(from, to, color), 32, 0.045, 8, false);
  return <mesh geometry={geometry}><meshStandardMaterial color={color} emissive={color} emissiveIntensity={live ? 0.7 : 0.05} /></mesh>;
}
function WorkshopGrid() {
  const grid = useMemo(() => new THREE.GridHelper(14, 28, "#42617d", "#22354c"), []);
  return <primitive object={grid} position={[0, 0, 0]} />;
}
function Battery({ selected, onClick }: { selected: boolean; onClick: () => void }) { return <group position={[-3, .5, 0]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
  <mesh><boxGeometry args={[1.05, 1.1, .7]} /><meshStandardMaterial color="#293548" metalness={.5} roughness={.35} emissive={selected ? "#1a3e5f" : "#000000"}/></mesh>
  <mesh position={[0, .67, 0]}><cylinderGeometry args={[.14,.14,.12,20]}/><meshStandardMaterial color="#c9913d" metalness={.8}/></mesh>
 </group>; }
function Switch({ closed, selected, onClick }: { closed: boolean; selected: boolean; onClick: () => void }) { return <group position={[0,.48,0]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
  <mesh><boxGeometry args={[1.25,.75,.7]}/><meshStandardMaterial color="#d9d3c7" roughness={.6} emissive={selected ? "#423f37" : "#000"}/></mesh>
  <mesh position={[0,.35,0]} rotation={[0,0,closed ? .15 : -.55]}><boxGeometry args={[.12,.75,.12]}/><meshStandardMaterial color={closed ? "#48bd82" : "#b94648"} metalness={.4} emissive={closed ? "#164e33" : "#4a1010"}/></mesh>
 </group>; }
function Lamp({ on, selected, onClick }: { on: boolean; selected: boolean; onClick: () => void }) { return <group position={[3,.55,0]} onClick={(e) => { e.stopPropagation(); onClick(); }}>
  <mesh position={[0,-.35,0]}><cylinderGeometry args={[.55,.65,.25,32]}/><meshStandardMaterial color="#283549" metalness={.5}/></mesh>
  <mesh position={[0,.18,0]}><sphereGeometry args={[.52,32,24]}/><meshStandardMaterial color={on ? "#fff1b0" : "#c9d0d8"} emissive={on ? "#e8a726" : "#111827"} emissiveIntensity={on ? 2 : .08} roughness={.25}/></mesh>
 </group>; }
function SceneContent() {
 const { switchClosed, readings, selected, select, toggleSwitch } = useLabStore(); const live = readings.lampOn;
 return <><color attach="background" args={["#07101c"]}/><ambientLight intensity={.5}/><directionalLight position={[4,8,5]} intensity={1.8} color="#dfe8ff" castShadow/>
  <pointLight position={[0,3,0]} intensity={live ? 10 : 1} color={live ? "#edac31" : "#52718e"}/>
  <Battery selected={selected === "battery"} onClick={() => select("battery")}/><Switch closed={switchClosed} selected={selected === "switch"} onClick={() => { select("switch"); toggleSwitch(); }}/><Lamp on={live} selected={selected === "lamp"} onClick={() => select("lamp")}/>
  <Wire from={[-2.45,.58,0]} to={[-.65,.58,0]} color="#b87333" live={live}/><Wire from={[.65,.58,0]} to={[2.45,.58,0]} color="#b87333" live={live}/><Wire from={[2.48,.35,-.2]} to={[-2.5,.35,-.2]} color="#285fcb" live={live}/>
  <WorkshopGrid />
  <OrbitControls makeDefault minDistance={5} maxDistance={12} target={[0,.4,0]}/>
 </>;
}
export function LabScene() { return <Canvas camera={{ position: [0, 4.2, 7], fov: 42 }} dpr={1} gl={{ antialias: false, alpha: false, powerPreference: "default" }} onCreated={({ gl }) => gl.setClearColor("#07101c", 1)} fallback={<div className="webgl-fallback">3D view needs WebGL support. Open this address in Brave directly, rather than the embedded preview.</div>}><SceneContent /></Canvas>; }
