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
import { Mesh } from 'three'
import { RefObject, useEffect, useRef } from 'react'
import { Ring } from '@react-three/drei'
import { useControls } from 'leva'
import { useSelectPlanetContext } from './context/selectPlanetContext'
import { Category } from './PlanetData'
import { useCategoryContext } from './context/CategoryContext'

type Props = {}

function Orbit({
  group,
  radius,
  color,
  rotPerSec = 0.1,
  subRotPersec = 0.05,
  subRadius = 0.1
}: {
  group: (RefObject<Mesh | null>[] | RefObject<Mesh | null>)[]
  radius: number
  color: Color
  rotPerSec?: number
  subRotPersec?: number
  subRadius?: number
}) {
  const {isTravelling} = useSelectPlanetContext();
  const oldTime = useRef(0);

  useFrame(({ clock }, _delta) => {
    let phase = 0
    let subPhase = 0;
    let time = isTravelling ? oldTime.current : clock.elapsedTime;

    group.forEach((refMesh) => {
      // if (refMesh  RefObject<Mesh | null>[])
      if (refMesh instanceof Array)
      {
        refMesh.forEach(ref => {
          ref.current && rotateAroundPointSubOrbit(time, rotPerSec, phase, ref.current, radius, subRotPersec, subPhase, subRadius)

          subPhase += (2 * Math.PI) / refMesh.length;
        })
      } else {
        refMesh.current && rotateAroundMiddle(time, rotPerSec, phase, refMesh.current, radius)
      }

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

function rotateAroundPointSubOrbit(time: number, rotPerSec1: number, phase1: number, mesh: Mesh, radius1: number, rotPerSec2: number, phase2: number, radius2: number) {
  let xInOrbit = radius1 * Math.cos(2 * Math.PI * time * rotPerSec1 + phase1)
  let zInOrbit = radius1 * Math.sin(2 * Math.PI * time * rotPerSec1 + phase1)

  let xInSubOrbit = radius2 * Math.cos(2 * Math.PI * time * rotPerSec2 + phase2) + xInOrbit
  let zInSubOrbit = radius2 * Math.sin(2 * Math.PI * time * rotPerSec2 + phase2) + zInOrbit

  mesh.position.x = xInSubOrbit;
  mesh.position.z = zInSubOrbit;
}

function HolyGraph3D({}: Props) {
  const libftRef = useRef<Mesh>(null)
  const { selectedCategories } = useCategoryContext();

  // Circle 1
  const bornRef = useRef<Mesh>(null)
  const printfRef = useRef<Mesh>(null)
  const gnlRef = useRef<Mesh>(null)

  // Circle 2
  const pipexRef = useRef<Mesh>(null)
  const miniTalkRef = useRef<Mesh>(null)
  const pushSwapRef = useRef<Mesh>(null)

  const fdfRef = useRef<Mesh>(null)
  const fractolRef = useRef<Mesh>(null)
  const soLongRef = useRef<Mesh>(null)

  // Circle 3
  const minishellRef = useRef<Mesh>(null)
  const philoRef = useRef<Mesh>(null)

  // Circle 4
  const netRef = useRef<Mesh>(null)

  const cpp00Ref = useRef<Mesh>(null)
  const cpp01Ref = useRef<Mesh>(null)
  const cpp02Ref = useRef<Mesh>(null)
  const cpp03Ref = useRef<Mesh>(null)
  const cpp04Ref = useRef<Mesh>(null)

  const cub3DRef = useRef<Mesh>(null)
  const miniRTRef = useRef<Mesh>(null)

  // Circle 5
  const ircRef = useRef<Mesh>(null)
  const webServRef = useRef<Mesh>(null)
  const inceptionRef = useRef<Mesh>(null)

  const cpp05Ref = useRef<Mesh>(null)
  const cpp06Ref = useRef<Mesh>(null)
  const cpp07Ref = useRef<Mesh>(null)
  const cpp08Ref = useRef<Mesh>(null)
  const cpp09Ref = useRef<Mesh>(null)

  // Circle 6
  const transRef = useRef<Mesh>(null)


  // --------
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
      <GrayPlanet category={Category.Algorithmic} {...leva} hoverText="libft" meshRef={libftRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Algorithmic])} />

      {/** Circle 1 */}
      <GrayPlanet category={Category.System} {...leva} hoverText="Born2beroot" meshRef={bornRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.System])} />
      <GrayPlanet category={Category.System} {...leva} hoverText="ft_printf" meshRef={printfRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.System])} />
      <GrayPlanet category={Category.System} {...leva} hoverText="get_next_line" meshRef={gnlRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.System])} />
      
      {/** Circle 2 */}
      <SoLongPlanet
        {...leva}
        meshRef={soLongRef}
        hoverText="so_long"
        radius={0}
        detail={0}
        rotationSpeed={2}
        planetScale={1.5}
      />
      <FdfPlanet {...leva} hoverText="FdF" meshRef={fdfRef} radius={0.5} rotationSpeed={2} planetScale={1.5} />
      <FractolPlanet
        {...leva}
        hoverText="fract-ol"
        meshRef={fractolRef}
        radius={0}
        rotationSpeed={2}
        planetScale={1.5}
      />

      <GrayPlanet category={Category.Concurrency} {...leva} hoverText="minitalk" meshRef={miniTalkRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Concurrency])} />
      <GrayPlanet category={Category.System} {...leva} hoverText="pipex" meshRef={pipexRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.System])} />

      <GrayPlanet category={Category.Algorithmic} {...leva} hoverText="push_swap" meshRef={pushSwapRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Algorithmic])} />

      {/** Circle 3 */}
      <GrayPlanet category={Category.System} {...leva} hoverText="minishell" meshRef={minishellRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.System])} />
      <GrayPlanet category={Category.Concurrency} {...leva} hoverText="Philosophers" meshRef={philoRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Concurrency])} />

      {/** Circle 4 */}
      <Cub3DPlanet
        {...leva}
        hoverText="cub3D"
        meshRef={cub3DRef}
        radius={0.5}
        rotationSpeed={0}
        planetScale={1.5}
      />
      <MiniRTPlanet
        {...leva}
        hoverText="miniRT"
        meshRef={miniRTRef}
        radius={0.5}
        rotationSpeed={0}
        planetScale={1.5}
      />

      <GrayPlanet category={Category.Networking} {...leva} hoverText="NetPractice" meshRef={netRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Networking])} />

      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 00" meshRef={cpp00Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 01" meshRef={cpp01Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 02" meshRef={cpp02Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 03" meshRef={cpp03Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 04" meshRef={cpp04Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />

      {/** Circle 5 */}
      <GrayPlanet category={Category.System} {...leva} hoverText="Inception" meshRef={inceptionRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.System])} />
      <GrayPlanet category={Category.Networking} {...leva} hoverText="webserv" meshRef={webServRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Networking])} />
      <GrayPlanet category={Category.Networking} {...leva} hoverText="ft_irc" meshRef={ircRef} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.Networking])} />

      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 05" meshRef={cpp05Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 06" meshRef={cpp06Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 07" meshRef={cpp07Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 08" meshRef={cpp08Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />
      <GrayPlanet category={Category.OOP} {...leva} hoverText="CPP 09" meshRef={cpp09Ref} radius={0.5} rotationSpeed={2} isSelected={selectedCategories.includes(Category[Category.OOP])} />


      {/** Circle 6 */}
      <TranscendencePlanet
        {...leva}
        hoverText="ft_transcendence"
        meshRef={transRef}
        radius={0.5}
        rotationSpeed={0}
        planetScale={1.5}
      />

      <Orbit group={[bornRef, printfRef, gnlRef]} radius={2} color={'white'} />
      <Orbit group={[pushSwapRef, [pipexRef, miniTalkRef], [fdfRef, fractolRef, soLongRef]]} radius={6} rotPerSec={0.05} subRotPersec={0.2} color={'white'} subRadius={1}/>
      <Orbit group={[philoRef, minishellRef]} radius={10} color={'white'} rotPerSec={0.025} />
      <Orbit group={[netRef, [cub3DRef, miniRTRef], [cpp00Ref, cpp01Ref, cpp02Ref, cpp03Ref, cpp04Ref]]} radius={14} color={'white'} subRadius={1} rotPerSec={0.0125} subRotPersec={0.2}/>
      <Orbit group={[inceptionRef, [cpp05Ref, cpp06Ref, cpp07Ref, cpp08Ref, cpp09Ref], [webServRef, ircRef]]} subRadius={1} subRotPersec={0.2} radius={18} color={'white'} rotPerSec={0.00625} />
      <Orbit group={[transRef]} radius={22} color={'white'} rotPerSec={0.00625} />

    </group>
  )
}

export default HolyGraph3D
