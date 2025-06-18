import { Color, useFrame, useThree } from '@react-three/fiber'
import {
  Cub3DPlanet,
  FdfPlanet,
  FractolPlanet,
  GrayPlanet,
  MiniRTPlanet,
  SoLongPlanet,
  TranscendencePlanet,
} from './Planets'
import { Vector3, BackSide, Mesh, MathUtils } from 'three'
import { RefObject, Suspense, useEffect, useRef } from 'react'
import { Bounds, CameraControls, Circle, Outlines, Ring, Sphere, useBounds } from '@react-three/drei'
import { useControls } from 'leva'
import { useSelectPlanetContext } from './context/selectPlanetContext'

type Props = {}

function Orbit({
  group,
  radius,
  color,
  rotPerSec = 0.1,
}: {
  group: RefObject<Mesh | null>[]
  radius: number
  color: Color
  rotPerSec?: number
}) {
  const {isTravelling} = useSelectPlanetContext();
  const oldTime = useRef(0);

  useFrame(({ clock }, _delta) => {
    let phase = 0
    group.forEach((refMesh) => {
      refMesh.current && rotateAroundMiddle(isTravelling ? oldTime.current : clock.elapsedTime, rotPerSec, phase, refMesh.current, radius)
      phase += (2 * Math.PI) / group.length
    })
    if (!isTravelling)
      oldTime.current = clock.elapsedTime;
  })

  return (
    <Ring args={[radius, radius + 0.01, 64]} rotation={[Math.PI/2, 0, 0]}>
      <meshBasicMaterial color={color} side={2} />
    </Ring>
    // <Sphere args={[radius]} >
    //   <meshBasicMaterial transparent opacity={0}/>
    //   <Outlines transparent thickness={3} color={color} />
    // </Sphere>
  )
}

function rotateAroundMiddle(time: number, rotPerSec: number, phase: number, mesh: Mesh, radius: number) {
  mesh.position.x = radius * Math.cos(2 * Math.PI * time * rotPerSec + phase)
  mesh.position.z = radius * Math.sin(2 * Math.PI * time * rotPerSec + phase)
}

function HolyGraph3D({}: Props) {
  const fdfRef = useRef<Mesh>(null)
  const libftRef = useRef<Mesh>(null)
  const fractolRef = useRef<Mesh>(null)
  const soLongRef = useRef<Mesh>(null)
  const cub3DRef = useRef<Mesh>(null)
  const miniRTRef = useRef<Mesh>(null)
  const transRef = useRef<Mesh>(null)
  const cameraControlsRef = useRef<CameraControls>(null)
  const {camera} = useThree();

  const leva = useControls({
    showTextAlways: { value: false, label: 'Always Show Text' },
  })

  useEffect(() => {
    camera.position.set(0, 20, 20);
    return () => {
    }
  }, [])
  

  return (
    <group>
      <GrayPlanet {...leva} hoverText="libft" meshRef={libftRef} onClick={() => {}} radius={0.5} rotationSpeed={2} />

      {/** Circle 2 */}
      <SoLongPlanet
        {...leva}
        meshRef={soLongRef}
        onClick={() => {}}
        hoverText="so_long"
        radius={0}
        detail={0}
        rotationSpeed={2}
      />

      <FdfPlanet {...leva} hoverText="FdF" meshRef={fdfRef} onClick={() => {}} radius={0.5} rotationSpeed={2} />

      <FractolPlanet
        {...leva}
        hoverText="fract-ol"
        meshRef={fractolRef}
        onClick={() => {}}
        radius={0}
        rotationSpeed={2}
      />

      {/** Circle 4 */}
      <Cub3DPlanet
        {...leva}
        hoverText="cub3D"
        meshRef={cub3DRef}
        onClick={() => {}}
        radius={0.5}
        rotationSpeed={0}
      />

      <MiniRTPlanet
        {...leva}
        hoverText="miniRT"
        meshRef={miniRTRef}
        onClick={() => {}}
        radius={0.5}
        rotationSpeed={0}
      />

      {/** Circle 6 */}
      <TranscendencePlanet
        {...leva}
        hoverText="ft_transcendence"
        meshRef={transRef}
        onClick={() => {}}
        radius={0.5}
        rotationSpeed={0}
      />

      <Orbit group={[]} radius={2} color={'white'} />
      <Orbit group={[fdfRef, fractolRef, soLongRef]} radius={4} rotPerSec={0.05} color={'white'} />
      <Orbit group={[cub3DRef, miniRTRef]} radius={10} color={'white'} rotPerSec={0.025} />
      <Orbit group={[transRef]} radius={15} color={'white'} rotPerSec={0.0125} />

      {/* <CameraControls
        ref={cameraControlsRef}
        minDistance={10}
        maxDistance={69}
        dragToOffset={false}
        makeDefault
      /> */}
      {/* <Orbit radius={1} color={"white"}/> */}
      {/* <Ring args={[0.89, 0.9]}/> */}
    </group>
  )
}

export default HolyGraph3D
