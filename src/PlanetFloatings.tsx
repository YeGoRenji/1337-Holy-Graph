import { useGLTF, useTexture } from "@react-three/drei";
import { FC } from "react";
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
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Suzanne.geometry}
      >
        <meshStandardMaterial color={"#FFCCCC"}/>
      </mesh>
    </group>
  )
}

function miniRTCube(props: any) {
  return (
    <mesh scale={0.1}>
      <boxGeometry/>
      <meshStandardMaterial color={"#CCFFCC"}/>
    </mesh>
  )
}

function miniRTCone(props: any) {
  return (
    <mesh scale={0.1}>
      <coneGeometry args={[0.5]}/>
      <meshStandardMaterial color={"#CCCCFF"}/>
    </mesh>
  )
}

function SoLongGhost(props: any) {
  const { nodes, materials } = useGLTF(ghostPath)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Ghost.geometry} material={materials.Ghost} />
    </group>
  )
}

function SoLongCherries(props: any) {
  const { nodes, materials } = useGLTF(cherriesPath)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Sphere002.geometry}
        material={materials.sterm}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Sphere002_1.geometry}
        material={materials.red}
      />
    </group>
  )
}

function SoLongGhostBlue(props: any) {
  const { nodes, materials } = useGLTF(ghostPath)
  const texture = useTexture(ghostBlueTex, (texture) => texture.flipY = false);
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Ghost.geometry} material={materials.Ghost} >
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  )
}


function FractolCube(props: any) {
  const { nodes, materials } = useGLTF(cubePath)
  return (
    <group scale={0.1} {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube.geometry}
        material={materials.Yellow}
      />
    </group>
  )
}

function FractolIcosa(props: any) {
  const { nodes, materials } = useGLTF(IcosaPath)
  return (
    <group scale={0.1} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Icosa.geometry} material={materials.Blue} />
    </group>
  )
}

function FractolTetra(props: any) {
  const { nodes, materials } = useGLTF(tetraPath)
  return (
    <group scale={0.1} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Tetra.geometry} material={materials.Orange} />
    </group>
  )
}
function TransRacketta(props: any) {
  const { nodes, materials } = useGLTF(RackettaPath)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Plane.geometry} material={materials.Face} />
      <mesh castShadow receiveShadow geometry={nodes.Plane_1.geometry} material={materials.Side} />
      <mesh castShadow receiveShadow geometry={nodes.Plane001.geometry} material={materials.Side} />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane001_1.geometry}
        material={materials.White}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane002.geometry}
        material={materials.White}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane002_1.geometry}
        material={materials.Side}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane002_2.geometry}
        material={materials.Face}
      />
    </group>
  )
}

const TransBall: FC = () => (
  <mesh scale={0.02}> 
    <icosahedronGeometry args={[1, 4]}/>
    <meshStandardMaterial flatShading color={"#EEEEEE"}/>
  </mesh>
)


function CubeWall1(props: any) {
  const { nodes, materials } = useGLTF(Wall1Path)
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Wall.geometry} material={materials.Material} />
    </group>
  )
}

function CubeWall2(props: any) {
  const { nodes } = useGLTF(Wall1Path)
  const texture = useTexture(metalTex);
  return (
    <group scale={0.05} {...props} dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Wall.geometry}>
        <meshStandardMaterial map={texture}/>
      </mesh>
    </group>
  )
}

function CubeFire(props: any) {
  const { nodes, materials } = useGLTF(afiaPath)
  return (
    <group scale={0.08} {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane.geometry}
        position={[0, 1, -1]}
        material={materials['Material.001']}
        rotation={[Math.PI / 2, 0, -Math.PI / 2]}
      />
    </group>
  )
}

export const miniRTFloatings = () => [miniRTCube, miniRTSuzan, miniRTCone];

export const SoLongFloatings = () => [SoLongGhost, SoLongCherries, SoLongGhostBlue];

export const FractolFloatings = () => [FractolCube, FractolIcosa, FractolTetra];

export const TransFloatings = () => [TransRacketta, TransBall, TransRacketta];

export const CubeFloatings = () => [CubeWall1, CubeFire, CubeWall2];