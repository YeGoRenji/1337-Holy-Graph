import { Color, useFrame } from "@react-three/fiber"
import { Cub3DPlanet, FdfPlanet, FractolPlanet, GrayPlanet, SoLongPlanet } from "./Planets"
import { Vector3, BackSide, Mesh, MathUtils } from "three";
import { RefObject, useRef } from "react";
import { CameraControls, Circle, Outlines, Ring, Sphere } from "@react-three/drei";

type Props = {}

function Orbit({group, radius, color}: {group: RefObject<Mesh | null>[], radius: number, color: Color}) {
  useFrame(({clock}, delta) => {
    let phase = 0;
    group.forEach((refMesh) => {
      refMesh.current && rotateAroundMiddle(clock.elapsedTime, 0.1, phase, refMesh.current, radius)
      phase += 2 * Math.PI / group.length
    })
  })

  return (
    <Ring args={[radius, radius + 0.01]}>
      <meshBasicMaterial color={color} side={2}/>
    </Ring>
    // <Sphere args={[radius]} >
    //   <meshBasicMaterial transparent opacity={0}/>
    //   <Outlines transparent thickness={3} color={color} />
    // </Sphere>
  )
}

function rotateAroundMiddle(time: number, rotPerSec: number, phase: number, mesh: Mesh, radius: number)
{
  mesh.position.x = radius * Math.cos(2 * Math.PI * time * rotPerSec + phase);
  mesh.position.y = radius * Math.sin(2 * Math.PI * time * rotPerSec + phase);
}

function HolyGraph3D({}: Props) {
  const fdfRef = useRef<Mesh>(null)
  const fdfRef2 = useRef<Mesh>(null)
  const libftRef = useRef<Mesh>(null)
  const fractolRef = useRef<Mesh>(null)
  const soLongRef = useRef<Mesh>(null)
  const cub3DRef = useRef<Mesh>(null)
  const cameraControlsRef = useRef<CameraControls>(null);


  return (
    <>
      <SoLongPlanet meshRef={soLongRef} meshProps={{
        position: 0
      }} onClick={() => {} }
      radius={0} detail={0} rotationSpeed={2}/>
      
      {/* <GrayPlanet
        meshRef={libftRef}
        meshProps={{ position: 0 }}
        onClick={() => {}} radius={0.5} detail={1} rotationSpeed={2}
      /> */}
      <Cub3DPlanet
        meshRef={cub3DRef}
        meshProps={{ position: 0 }}
        onClick={() => {}} radius={0.5} detail={1} rotationSpeed={0}
      />

      <FdfPlanet onClick={(mesh) => cameraControlsRef.current?.setTarget(mesh.position.x, mesh.position.y, mesh.position.z, true)} meshRef={fdfRef} meshProps={{position: [0, 0, 0]}} radius={0.5} detail={2} rotationSpeed={2}/>

      <FractolPlanet meshRef={fractolRef} meshProps={{ position: 0 }}
        onClick={() => {}} radius={0} detail={0} rotationSpeed={2}
      />

      <Orbit group={[]} radius={10} color={"white"}/>
      <Orbit group={[fdfRef, fractolRef, soLongRef]} radius={4} color={"white"}/>
      <Orbit group={[]} radius={2} color={"white"}/>

      {/* <CameraControls
        ref={cameraControlsRef}
        minDistance={10}
        maxDistance={69}
        dragToOffset={false}
        makeDefault
      /> */}
      {/* <Orbit radius={1} color={"white"}/> */}
      {/* <Ring args={[0.89, 0.9]}/> */}
    </>
  )
}

export default HolyGraph3D