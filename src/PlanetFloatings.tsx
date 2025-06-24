import { useGLTF } from "@react-three/drei";
import { FC } from "react";
import blenderHeadPath from "./assets/models/blenderHead.glb"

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
  const { nodes, materials } = useGLTF(blenderHeadPath)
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

export const miniRTFloatings = () => [miniRTCube, miniRTSuzan, miniRTCone];