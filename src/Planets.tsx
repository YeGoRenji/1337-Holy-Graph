import { Billboard, Outlines, Sphere, Text, Trail, useAnimations } from '@react-three/drei'
import { useFrame, useThree, Vector3 as Vector3Type } from '@react-three/fiber'
import { FC, RefObject, useEffect, useRef, useState } from 'react'
import { BufferGeometry, DoubleSide, Mesh, MeshBasicMaterial, Object3D, RepeatWrapping, Vector3 } from 'three'
import { useGLTF, useTexture } from '@react-three/drei'

import fractolPath from './assets/models/Fractol.glb'
import fractolHighPath from './assets/models/FractolHighRes.glb'
import fractolBaseMap from './assets/textures/MandelBrotSetNew.png'
import fractolDisplacement from './assets/textures/MandelBrotSetDisplacement.png'
import fractolNormal from './assets/textures/MandelBrotSetNormalMap.png'
import pacmanPath from './assets/models/PACMAN.glb'
import pumpkinPath from './assets/models/pumpkinGeometry.glb'

import pingpongPath from './assets/models/pingpong.glb'
import { RotationAwareTrail } from './components/RotationAwareTrail'
import { useSelectPlanetContext } from './context/selectPlanetContext'
import { Category, categoryToColor, planetData } from './PlanetData'


useGLTF.preload(fractolPath);
useGLTF.preload(fractolHighPath);
useGLTF.preload(pacmanPath);
useGLTF.preload(pumpkinPath);
useGLTF.preload(pingpongPath);


export type PlanetProps = {
  meshRef: RefObject<Mesh | null>
  hoverText: string
  radius: number
  detail?: number
  rotationSpeed: number
  showTextAlways?: boolean
  category?: Category
  isSelected?: boolean
}

const refreshRate = 0.1

const FdfPlanet: FC<PlanetProps> = ({
  meshRef,
  showTextAlways = false,
  radius,
  detail = 2,
  hoverText,
  rotationSpeed,
  isSelected = true
}) => {
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  
  const {setSelectedPlanet, selectedPlanet, setTravelling} = useSelectPlanetContext();

  const planetRef = useRef<Object3D>(null)
  const [text, setText] = useState<string>('')
  let accTime = useRef(0)

  useFrame((_state, delta) => {
    if (meshRef.current && planetRef.current) {
      planetRef.current.rotateY(delta * rotationSpeed)
      planetRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta).clampScalar(1, 1.2)
      accTime.current += delta
      if (accTime.current >= refreshRate) {
        accTime.current = 0
        if (hovered || showTextAlways) {
          if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
        } else {
          if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
        }
      }
    }
  })

  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <group
        ref={planetRef}
        onPointerEnter={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (selectedPlanet === null)
          {
            setTravelling(true)
            setSelectedPlanet({ planet: FdfPlanet, mesh: meshRef.current, planetInfo: planetData['fdf'] })
          }
        }}
      >
        <Sphere args={[radius * 0.8]}>
          <meshBasicMaterial color="black" />
        </Sphere>
        <mesh>
          {/* <sphereGeometry args={[radius, 16 * detail, 8 * detail]}/> */}
          <icosahedronGeometry args={[radius, detail]} />
          {/* <Wireframe stroke="#FFFFFF"/> */}
          <meshBasicMaterial wireframe color={isSelected ? (hovered ? '#FFDDAA' : '#FFFFFF') : '#202020'} />
        </mesh>
      </group>
    </group>
  )
}

const GrayPlanet: FC<PlanetProps> = ({
  meshRef,
  showTextAlways = false,
  hoverText,
  radius,
  detail = 3,
  rotationSpeed,
  category,
  isSelected
}) => {
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  const planetRef = useRef<Object3D>(null)
  const [text, setText] = useState<string>('')
  let accTime = useRef(0)

  useFrame((_state, delta) => {
    if (meshRef.current && planetRef.current) {
      planetRef.current.rotateY(delta * rotationSpeed)
      planetRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta).clampScalar(1, 1.2)
      accTime.current += delta
      if (accTime.current >= refreshRate) {
        accTime.current = 0
        if (hovered || showTextAlways) {
          if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
        } else {
          if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
        }
      }
    }
  })

  useEffect(() => {
    console.log(hoverText, category)
  })

  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <mesh ref={planetRef} onPointerEnter={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <icosahedronGeometry args={[radius, detail]} />
        <meshStandardMaterial flatShading color={isSelected ? (category ? categoryToColor[category] : '#424242') : '#202020'} />
      </mesh>
    </group>
  )
}

const FractolPlanet: FC<PlanetProps> = ({ meshRef, showTextAlways = false, hoverText, rotationSpeed, detail, isSelected = true }) => {
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  const shaderRef = useRef<any>(null)
  const {setSelectedPlanet, selectedPlanet, setTravelling} = useSelectPlanetContext();

  const { nodes } = useGLTF(detail ? fractolHighPath : fractolPath)
  const [colorMap, displacement, normalMap] = useTexture(
    [fractolBaseMap, fractolDisplacement, fractolNormal],
    (textures) => {
      textures.forEach((texture) => (texture.wrapS = RepeatWrapping))
    }
  )

  const [text, setText] = useState<string>('')
  let accTime = useRef(0)
  const planetRef = useRef<Object3D>(null)

  useFrame((_state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotateZ(delta * rotationSpeed)
      planetRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta).clampScalar(1, 1.2)
    }
    if (shaderRef.current) {
      shaderRef.current.time = _state.clock.elapsedTime
    }
    accTime.current += delta
    if (accTime.current >= refreshRate) {
      accTime.current = 0
      if (hovered || showTextAlways) {
        if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
      } else {
        if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
      }
    }
  })

  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <mesh
        ref={planetRef}
        onPointerEnter={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        geometry={nodes.Fractol.geometry}
        onClick={() => {
          if (selectedPlanet === null)
          {
            setTravelling(true)
            setSelectedPlanet({ planet: FractolPlanet, mesh: meshRef.current, planetInfo: planetData['fractol'] })
          }
        }}
        rotation={[Math.PI/2, 0, 0]}
      >
        <meshStandardMaterial
          color={isSelected ? (hovered ? '#FF9000' : 'white') : '#202020'}
          map={colorMap}
          normalScale={2}
          displacementMap={displacement}
          displacementScale={0.01}
          normalMap={normalMap}
        />
        {/* <fractalMaterial ref={shaderRef}/> */}
      </mesh>
    </group>
  )
}

const SoLongPlanet: FC<PlanetProps> = ({
  meshRef,
  showTextAlways = false,
  hoverText,
  rotationSpeed,
  isSelected = true
}) => {
  const { nodes, materials, animations } = useGLTF(pacmanPath)
  const { actions } = useAnimations(animations, meshRef)
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  const {setSelectedPlanet, selectedPlanet, setTravelling} = useSelectPlanetContext();

  const planetRef = useRef<Object3D>(null)
  const [text, setText] = useState<string>('')
  let accTime = useRef(0)

  useEffect(() => {
    actions['PACMAN EAT']?.play()
  })

  useFrame((_state, delta) => {
    if (meshRef.current && planetRef.current) {
      planetRef.current.rotateY(delta * rotationSpeed)
      planetRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta).clampScalar(1, 1.2)
      accTime.current += delta
      if (accTime.current >= refreshRate) {
        accTime.current = 0
        if (hovered || showTextAlways) {
          if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
        } else {
          if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
        }
      }
    }
  })

  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <group
        onPointerEnter={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (selectedPlanet === null)
          {
            setTravelling(true)
            setSelectedPlanet({ planet: SoLongPlanet, mesh: meshRef.current, planetInfo: planetData['soLong'] })
          }
        }}
        ref={planetRef}
      >
        <group name="Scene">
          <group name="Pacman">
            <skinnedMesh
              name="Eyes"
              geometry={nodes.Eyes.geometry}
              material={materials.pacman}
              skeleton={nodes.Eyes.skeleton}
            />
            <skinnedMesh
              name="Pacman_Mesh"
              geometry={nodes.Pacman_Mesh.geometry}
              material={materials.pacman}
              skeleton={nodes.Pacman_Mesh.skeleton}
              frustumCulled={false}
            />
            <primitive object={nodes.TOP1} />
            <primitive object={nodes.BOTTOM_1} />
            <primitive object={nodes.TOP2} />
            <primitive object={nodes.TOP3} />
            <primitive object={nodes.TOP_4} />
            <primitive object={nodes.TOP_5} />
            <primitive object={nodes.BOTTOM_2} />
            <primitive object={nodes.BOTTOM_3} />
            <primitive object={nodes.BOTTOM_4} />
            <primitive object={nodes.BOTTOM_5} />
            <primitive object={nodes.eyes} />
            <primitive object={nodes.neutral_bone} />
          </group>
        </group>
        <meshBasicMaterial color={isSelected ? (hovered ? '#FFDDAA' : 'white') : '#202020'} />
      </group>
    </group>
  )
}

const Cub3DPlanet: FC<PlanetProps> = ({
  meshRef,
  showTextAlways = false,
  hoverText,
  radius,
  detail = 1,
  rotationSpeed,
  isSelected = true
}) => {
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  const {setSelectedPlanet, selectedPlanet, setTravelling, isTravelling} = useSelectPlanetContext();

  const planetRef = useRef<Object3D>(null)
  const [text, setText] = useState<string>('')
  let accTime = useRef(0)

  useFrame((_state, delta) => {
    if (meshRef.current && planetRef.current) {
      planetRef.current.rotateY(delta * rotationSpeed)
      planetRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta).clampScalar(1, 1.2)
      accTime.current += delta
      if (accTime.current >= refreshRate) {
        accTime.current = 0
        if (hovered || showTextAlways) {
          if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
        } else {
          if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
        }
      }
    }
  })

  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <group ref={planetRef} onPointerEnter={() => setHovered(true)} onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (selectedPlanet === null)
          {
            setTravelling(true)
            setSelectedPlanet({ planet: Cub3DPlanet, mesh: meshRef.current, planetInfo: planetData['cub3d'] })
          }
        }}
        >
        <Pumpkin scale={1.005} />
        <mesh>
          <sphereGeometry args={[radius, detail * 16, detail * 8]} />
          <meshStandardMaterial color={isSelected ? '#202040' : '#202020'} />
        </mesh>
      </group>
    </group>
  )
}

const Pumpkin: FC<{ scale: number }> = ({ scale }) => {
  const { nodes } = useGLTF(pumpkinPath)
  const ref = useRef<Object3D>(null)
  const shaderRef = useRef<any>(null)

  useFrame((_state, delta) => {
    if (shaderRef.current) {
      if (shaderRef.current.uH <= -1) {
        ref.current?.rotation.set(randomRot(), randomRot(), randomRot())
        shaderRef.current.uH = 0.6
      }
      shaderRef.current.uH -= delta * 0.5
    }
    // if (h.current <= -0.8) {
    //   ref.current?.rotation.set(randomRot(), randomRot(), randomRot())
    //   h.current = 0.6
    // }
    // h.current -= delta
    // if (h.current > 2.0) h.current = -2.0
    // if (shaderRef.current) shaderRef.current.uH = h.current
  })

  return (
    <mesh geometry={nodes.Pumpkin.geometry} scale={scale} dispose={null} ref={ref} rotation={[Math.PI / 2, 0, 0]}>
      {/* <meshStandardMaterial color={"#FF0000"}/> */}
      <scanMaterial ref={shaderRef} />
      {/* <Geometry>
        <Base geometry={nodes.Pumpkin.geometry}/>
        <Cutter radius={radius} onRotate={() => ref.current?.rotation.set(randomRot(), randomRot(), randomRot())}/>
      </Geometry> */}
    </mesh>
  )
}

const randomRot = () => {
  return Math.random() * 360
}

const circleSizeFunc = (x: number) => {
  if (x <= -0.5 || x >= 0.5) {
    return 0
  }
  return Math.sqrt(1 - 4 * x * x)
}

const MiniRTPlanet: FC<PlanetProps> = ({
  meshRef,
  showTextAlways = false,
  radius,
  hoverText,
  rotationSpeed,
  isSelected = true
}) => {
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  const shaderRef = useRef<any>(null)
  const ref = useRef<Object3D>(null)
  const [currentShape, setCurrentShape] = useState(0)
  const shapes_len = 4
  const scannerRef = useRef<Object3D>(null)
  const {setSelectedPlanet, selectedPlanet, setTravelling} = useSelectPlanetContext();

  const planetRef = useRef<Object3D>(null)
  const [text, setText] = useState<string>('')
  let accTime = useRef(0)

  useFrame((_state, delta) => {
    if (meshRef.current && planetRef.current) {
      planetRef.current.rotateY(delta * rotationSpeed)
      planetRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta).clampScalar(1, 1.2)
      accTime.current += delta
      if (accTime.current >= refreshRate) {
        accTime.current = 0
        if (hovered || showTextAlways) {
          if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
        } else {
          if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
        }
      }
    }

    if (shaderRef.current) {
      if (shaderRef.current.uH <= -1) {
        ref.current?.rotation.set(randomRot(), randomRot(), randomRot())
        shaderRef.current.uH = 0.6
        scannerRef.current?.position.set(0, shaderRef.current.uH, 0)
        setCurrentShape((curr) => (curr + 1) % shapes_len)
      }
      shaderRef.current.uH -= delta * 0.2
      scannerRef.current?.position.set(0, shaderRef.current.uH, 0)
      if (scannerRef.current?.position.y) {
        let size = circleSizeFunc(scannerRef.current?.position.y)
        scannerRef.current?.scale.set(size, size, 0)
      }
      // scannerRef.current.
    }
  })
  const { camera } = useThree()
  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <group ref={planetRef} onPointerEnter={() => setHovered(true)} onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (selectedPlanet === null)
          {
            setTravelling(true)
            setSelectedPlanet({ planet: MiniRTPlanet, mesh: meshRef.current, planetInfo: planetData['minirt'] })
          }
        }}
        >
        <pointLight color={"#FF4C4C"} distance={10}/>
        <mesh>
          <sphereGeometry args={[radius]} />
          <meshMatcapMaterial transparent opacity={0.2} color={isSelected ? '#FF5050' : '#202020'} />
          {/* <MeshTransmissionMaterial transparent/> */}
          <Outlines transparent thickness={4} color={isSelected ? '#FF5050' : '#202020'} />
        </mesh>
        <group ref={ref}>
          <mesh>
            {currentShape === 0 && <coneGeometry args={[radius / 2, radius * 0.9]} />}
            {currentShape === 1 && <sphereGeometry args={[radius * 0.7]} />}
            {currentShape === 2 && <cylinderGeometry args={[radius / 2, radius / 2, 0.5]} />}
            {currentShape === 3 && <boxGeometry args={[radius, radius, radius]} />}
            <dottedScanMaterial
              side={DoubleSide}
              color={[1, 0.3, 0.3]}
              cameraPosition={camera.position}
              ref={shaderRef}
            />
          </mesh>
          <mesh renderOrder={-1} rotation={[Math.PI / 2, 0, 0]} ref={scannerRef}>
            <circleGeometry args={[radius]} />
            <meshBasicMaterial side={DoubleSide} transparent opacity={0.1} color={'#FFFFFF'} />
          </mesh>
        </group>
      </group>
    </group>
  )
}

const TranscendencePlanet: FC<PlanetProps> = ({
  meshRef,
  showTextAlways = false,
  hoverText,
  rotationSpeed,
  detail,
  isSelected = true
}) => {
  const [hovered, setHovered] = useState(false)
  const scale = new Vector3()
  const rightPaddleRef = useRef<Mesh>(null)
  const leftPaddleRef = useRef<Mesh>(null)
  const { nodes, materials } = useGLTF(pingpongPath)
  const coreRef = useRef<Mesh>(null)
  const {setSelectedPlanet, selectedPlanet, setTravelling} = useSelectPlanetContext();

  const planetRef = useRef<Object3D>(null)
  const [text, setText] = useState<string>('')
  let accTime = useRef(0)

  useFrame((_state, delta) => {
    if (meshRef.current && planetRef.current) {
      planetRef.current.rotateY(delta * rotationSpeed)
      accTime.current += delta
      if (accTime.current >= refreshRate) {
        accTime.current = 0
        if (hovered || showTextAlways) {
          if (text != hoverText) setText((old) => old.concat(hoverText[old.length]))
        } else {
          if (text.length != 0) setText((old) => old.slice(0, old.length - 1))
        }
      }
    }
    // if (coreRef.current) {
    //   coreRef.current.scale.lerp(scale.setScalar(hovered ? 1.4 : 1), 10 * delta)
    // }
  })

  return (
    <group ref={meshRef}>
      <Billboard>
        <Text font="/10Pixel-Bold.otf" anchorX={'left'} position={[0.5, 0.8, 0]} scale={0.4}>
          {text}
        </Text>
      </Billboard>
      <group ref={planetRef} onPointerEnter={() => setHovered(true)} onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (selectedPlanet === null)
          {
            setTravelling(true)
            setSelectedPlanet({ planet: TranscendencePlanet, mesh: meshRef.current, planetInfo: planetData['ftTranscendence'] })
          }
        }}
        >
        <mesh ref={coreRef} geometry={nodes.Table.geometry} receiveShadow>
          {/* <icosahedronGeometry args={[radius, detail]} /> */}
          <meshStandardMaterial color={isSelected ? (hovered ? '#FFDDAA' : 'white') : '#202020'} {...(isSelected && { map: materials.PingPong.map })} />
        </mesh>
        <Racketta detail={detail} geometry={nodes.RightRaketta.geometry} ref={rightPaddleRef} radius={0.56} planetRef={meshRef} />
        <Ball detail={detail} rightPaddleRef={rightPaddleRef} leftPaddleRef={leftPaddleRef} radius={0.55} />
        <Racketta
          detail={detail}
          geometry={nodes.LeftRaketta.geometry}
          ref={leftPaddleRef}
          side={-1}
          radius={0.56}
          planetRef={meshRef}
        />
      </group>
    </group>
  )
}

const Racketta: FC<{
  geometry: BufferGeometry
  radius: number
  ref: RefObject<Mesh | null>
  planetRef: RefObject<Mesh | null>
  side?: number
  detail?: number
}> = ({ geometry, radius, planetRef, ref, side = 1, detail }) => {
  const changeTime = 2
  const matRef = useRef<MeshBasicMaterial>(null)
  const paddleAngleSpan = Math.PI / 8
  const accTime = useRef(0)
  const dir = useRef(1)
  const paddleRef = useRef<Object3D>(null)

  useFrame((_state, delta) => {
    if (ref.current && planetRef.current) {
      accTime.current += delta
      if (accTime.current > changeTime) {
        accTime.current = 0
        dir.current = Math.random() > 0.5 ? 1 : -1
      }
      ref.current.rotateZ(dir.current * side * delta)

      if (
        ref.current.rotation.z >= Math.PI / 2 - paddleAngleSpan * 2 ||
        ref.current.rotation.z < -(Math.PI / 2 - paddleAngleSpan * 2)
      ) {
        dir.current *= -1
        ref.current.rotateZ(dir.current * side * delta)
      }
    }
  })

  return (
    <RotationAwareTrail
      width={0.9} // Width of the line
      color={'#FFFFFF'} // Color of the line
      length={7.5} // Length of the line
      decay={1} // How fast the line fades away
      local={true} // Use local coordinates instead of world coordinates
      stride={0} // Min distance between previous and current point
      interval={1} // Number of frames to wait before next calculation
      attenuation={(width) => width} // A function to define the width in each point along it.
      {...(detail === undefined && { target: paddleRef })}
    >
      <group ref={ref}>
        <mesh
          ref={paddleRef}
          scale={0.8}
          position={[side * radius, 0, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          geometry={geometry}
          castShadow
        >
          <meshStandardMaterial ref={matRef} color={'#0166c0'} />
        </mesh>
      </group>
    </RotationAwareTrail>
  )
}

function inCollisionRange(rot: number, close: number = Math.PI / 24): boolean {
  if (Math.abs(rot - 0) <= close) return true
  if (Math.abs(rot - Math.PI) <= close) return true
  return false
}

const Ball: FC<{ detail?: number, radius: number; rightPaddleRef: RefObject<Mesh | null>; leftPaddleRef: RefObject<Mesh | null> }> = ({
  radius,
  rightPaddleRef,
  leftPaddleRef,
  detail
}) => {
  const ref = useRef<Mesh>(null)
  const parentRef = useRef<Object3D>(null)
  const matRef = useRef<MeshBasicMaterial>(null)
  const dir = useRef(1)


  const collide = (delta: number) => {
    if (ref.current) {
      dir.current *= -1
      matRef.current?.color.set('#FF5050')
      while (inCollisionRange(ref.current.rotation.y)) ref.current.rotateY(dir.current * delta)
      matRef.current?.color.set('#FFFFFF')
    }
  }

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotateY(dir.current * delta)

      if (matRef.current && rightPaddleRef.current && leftPaddleRef.current) {
        if (inCollisionRange(ref.current.rotation.y)) {
          let inRight = Math.abs(ref.current.rotation.x) < Math.PI / 2

          if (inRight) {
            // ("in right!")
            if (inCollisionRange(rightPaddleRef.current.rotation.z, Math.PI / 16)) {
              collide(delta)
            }
          } else {
            if (inCollisionRange(leftPaddleRef.current.rotation.z, Math.PI / 16)) {
              collide(delta)
            }
          }
        }
      }
    }
  })

  return (
    <RotationAwareTrail
      width={0.5} // Width of the line
      color={'white'} // Color of the line
      length={2.5} // Length of the line
      decay={1} // How fast the line fades away
      local={true} // Use local coordinates instead of world coordinates
      stride={0} // Min distance between previous and current point
      interval={1} // Number of frames to wait before next calculation
      attenuation={(width) => width} // A function to define the width in each point along it.
      {...(detail === undefined && { target: parentRef })}
    >
      <group ref={ref}>
        <mesh ref={parentRef} position={[radius, 0, 0]}>
          <sphereGeometry args={[0.03]} />
          <meshStandardMaterial ref={matRef} color={'#FFFFFF'} />
        </mesh>
      </group>
      <meshBasicMaterial color={'red'} />
    </RotationAwareTrail>
  )
}

export { GrayPlanet, FdfPlanet, FractolPlanet, SoLongPlanet, Cub3DPlanet, MiniRTPlanet, TranscendencePlanet }
