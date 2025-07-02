import { useGLTF, useTexture } from "@react-three/drei";
import { FC, useEffect } from "react";
import blenderHeadPath from "./assets/models/blenderHead.glb"
import ghostPath from "./assets/models/GhostOrange.glb"
import cherriesPath from "./assets/models/PacmanCherry.glb"

import tetraPath from "./assets/models/Tetra.glb"
import cubePath from "./assets/models/Cube.glb"
import IcosaPath from "./assets/models/Icosa.glb"

import RackettaPath from "./assets/models/Racketta.glb"

import afiaPath from "./assets/models/3afia.glb"

import Wall1Path from "./assets/models/Wall1.glb"

import ghostBlueTex from "./assets/textures/ghostTexBlue.png"

import metalTex from "./assets/textures/Metal.png"

import matcapPorclain from "./assets/textures/matcap-porcelain-white.jpg"

useGLTF.preload(blenderHeadPath)
useGLTF.preload(ghostPath)
useGLTF.preload(cherriesPath)
useGLTF.preload(cubePath)
useGLTF.preload(tetraPath)
useGLTF.preload(IcosaPath)
useGLTF.preload(RackettaPath)

const FdfCone: FC = () => (
  <mesh scale={0.1}>
    <coneGeometry args={[0.5]}/>
    <meshBasicMaterial wireframe/>
  </mesh>
)

const FdfBox: FC = () => (
  <mesh scale={0.1}>
    <boxGeometry/>
    <meshBasicMaterial wireframe/>
  </mesh>
)

const FdfIcosa: FC = () => (
  <mesh scale={0.1}> 
    <icosahedronGeometry args={[1, 2]} />
    <meshBasicMaterial wireframe/>
  </mesh>
)

export const FdfFloatings = () => [FdfCone, FdfBox, FdfIcosa];


function miniRTSuzan(props: any) {
  const { nodes } = useGLTF(blenderHeadPath)
  const tex = useTexture(matcapPorclain);

  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh
        geometry={nodes.Suzanne.geometry}
      >
        <meshMatcapMaterial matcap={tex} color={"#FFCCCC"}/>
      </mesh>
    </group>
  )
}

function miniRTCube(props: any) {
  const tex = useTexture(matcapPorclain);

  return (
    <mesh scale={0.1}>
      <boxGeometry/>
      <meshMatcapMaterial matcap={tex} color={"#CCFFCC"}/>
    </mesh>
  )
}

function miniRTCone(props: any) {
  const tex = useTexture(matcapPorclain);

  return (
    <mesh scale={0.1}>
      <coneGeometry args={[0.5]}/>
      <meshMatcapMaterial matcap={tex} color={"#CCCCFF"}/>
    </mesh>
  )
}

function SoLongGhost(props: any) {
  const tex = useTexture(matcapPorclain);

  const { nodes, materials } = useGLTF(ghostPath)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh   geometry={nodes.Ghost.geometry}>
        <meshMatcapMaterial map={materials.Ghost.map} matcap={tex}/>
      </mesh>
    </group>
  )
}

function SoLongCherries(props: any) {
  const tex = useTexture(matcapPorclain);
  const { nodes, materials } = useGLTF(cherriesPath)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh
        
        
        geometry={nodes.Sphere002.geometry}
        // material={materials.sterm}
      >
        <meshMatcapMaterial color={"#30FF30"} matcap={tex}/>
      </mesh>
      <mesh
        
        
        geometry={nodes.Sphere002_1.geometry}
      >
        <meshMatcapMaterial color={"#FF3030"} matcap={tex}/>
      </mesh>
    </group>
  )
}

function SoLongGhostBlue(props: any) {
  const { nodes } = useGLTF(ghostPath)
  const tex = useTexture(matcapPorclain);
  const texture = useTexture(ghostBlueTex, (texture) => texture.flipY = false);
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh   geometry={nodes.Ghost.geometry}>
        <meshMatcapMaterial map={texture} matcap={tex} />
      </mesh>
    </group>
  )
}


function FractolCube(props: any) {
  const { nodes, materials } = useGLTF(cubePath)
  return (
    <group scale={0.1} {...props} dispose={null}>
      <mesh
        
        
        geometry={nodes.Cube.geometry}
      >
        <meshMatcapMaterial color={materials.Yellow.color}/>
      </mesh>
    </group>
  )
}

function FractolIcosa(props: any) {
  const { nodes, materials } = useGLTF(IcosaPath)
  return (
    <group scale={0.1} {...props} dispose={null}>
      <mesh   geometry={nodes.Icosa.geometry}>
        <meshMatcapMaterial color={materials.Blue.color}/>
      </mesh>
    </group>
  )
}

function FractolTetra(props: any) {
  const { nodes, materials } = useGLTF(tetraPath)
  return (
    <group scale={0.1} {...props} dispose={null}>
      <mesh   geometry={nodes.Tetra.geometry}>
        <meshMatcapMaterial color={materials.Orange.color}/>
      </mesh>
    </group>
  )
}

function TransRacketta(props: any) {
  const { nodes, materials } = useGLTF(RackettaPath)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh
        
        
        geometry={nodes.Racketta_1.geometry}
      >
        <meshMatcapMaterial color={materials.White.color}/>
      </mesh>
      <mesh
        
        
        geometry={nodes.Racketta_2.geometry}
      >
        <meshMatcapMaterial color={materials.Side.color}/>
      </mesh>
      <mesh
        
        
        geometry={nodes.Racketta_3.geometry}
      >
        <meshMatcapMaterial color={materials.Face.color}/>
      </mesh>
    </group>
  )
}

const TransBall: FC = () => (
  <mesh scale={0.02}> 
    <icosahedronGeometry args={[1, 4]}/>
    <meshMatcapMaterial flatShading color={"#EEEEEE"}/>
  </mesh>
)


function CubeWall1(props: any) {
  const { nodes, materials } = useGLTF(Wall1Path)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh geometry={nodes.Wall.geometry}>
        <meshMatcapMaterial map={materials.Material.map} />
      </mesh>
    </group>
  )
}

function CubeWall2(props: any) {
  const { nodes } = useGLTF(Wall1Path)
  const texture = useTexture(metalTex);
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh geometry={nodes.Wall.geometry}>
        <meshMatcapMaterial map={texture}/>
      </mesh>
    </group>
  )
}

function CubeFire(props: any) {
  const { nodes, materials } = useGLTF(afiaPath)

  return (
    <group scale={0.08} {...props} dispose={null}>
      <mesh
        geometry={nodes.Plane.geometry}
        position={[0, 1, -1]}
        // material={materials['Material.001']}
        rotation={[Math.PI / 2, 0, -Math.PI / 2]}
      >
        <meshMatcapMaterial alphaTest={0.5} map={materials['Material.001'].map} />
      </mesh>
    </group>
  )
}

export const miniRTFloatings = () => [miniRTCube, miniRTSuzan, miniRTCone];

export const SoLongFloatings = () => [SoLongGhost, SoLongCherries, SoLongGhostBlue];

export const FractolFloatings = () => [FractolCube, FractolIcosa, FractolTetra];

export const TransFloatings = () => [TransRacketta, TransBall, TransRacketta];

export const CubeFloatings = () => [CubeWall1, CubeFire, CubeWall2];