import { Outlines, Sphere, Trail, useAnimations } from "@react-three/drei"
import { useFrame, useThree, Vector3 as Vector3Type } from "@react-three/fiber"
import { FC, RefObject, useEffect, useRef, useState } from "react"
import { BufferGeometry, DoubleSide, Euler, FrontSide, Material, MathUtils, Mesh, MeshBasicMaterial, Object3D, RepeatWrapping, SphereGeometry, Vector3 } from "three"
import { useGLTF, useTexture, } from '@react-three/drei'

import fractolPath from './assets/models/Fractol.glb'
import fractolBaseMap from './assets/textures/MandelBrotSet.png'
import fractolDisplacement from './assets/textures/MandelBrotSetDisplacement.png'
import fractolNormal from './assets/textures/MandelBrotSetNormalMap.png'
import pacmanPath from './assets/models/PACMAN.glb'
import pumpkinPath from './assets/models/pumpkinGeometry.glb'

import pingpongPath from './assets/models/pingpong.glb'

type PlanetProps = {
  meshRef: RefObject<Mesh | null>
  meshProps: {
    position: Vector3Type,
  }
  onClick: (mesh: Mesh) => void
  radius: number
  detail: number
  rotationSpeed: number
}

const FdfPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed }) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateZ(delta * rotationSpeed)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
  })

  return (
    <group ref={meshRef} 
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => onClick(meshRef.current!)}
      >
      <Sphere args={[radius * 0.8]}>
        <meshBasicMaterial color="black"/>
      </Sphere>
      <mesh
        {...meshProps}
      >
        {/* <sphereGeometry args={[radius, 16 * detail, 8 * detail]}/> */}
        <icosahedronGeometry args={[radius, detail]} />
        {/* <Wireframe stroke="#FFFFFF"/> */}
        <meshBasicMaterial wireframe color={hovered ? "#FFDDAA" : "#FFFFFF"} />
      </mesh>

    </group>
  )
}

const GrayPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateZ(delta * rotationSpeed)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
  })

  return (
    <mesh ref={meshRef}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[radius, detail]} />
        <meshMatcapMaterial flatShading color={"#696969"}/>
    </mesh>
  )
}

const FractolPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()
  const shaderRef = useRef<any>(null)

  const { nodes } = useGLTF(fractolPath)
  const [colorMap, displacement, normalMap] = useTexture([
    fractolBaseMap,
    fractolDisplacement,
    fractolNormal
  ], (textures) => {
    textures.forEach((texture) => texture.wrapS = RepeatWrapping)
  })

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateZ(delta * rotationSpeed)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
    if (shaderRef.current)
    {
      shaderRef.current.time = _state.clock.elapsedTime;
    }
  })

  return (
    <group 
      ref={meshRef} dispose={null}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
      <mesh geometry={nodes.Fractol.geometry}>
        <meshStandardMaterial color={"#FF9000"} map={colorMap} normalScale={2} displacementMap={displacement} displacementScale={0.05}  normalMap={normalMap}/>
        {/* <fractalMaterial ref={shaderRef}/> */}
      </mesh>
    </group>
  )
}

const SoLongPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const { nodes, materials, animations } = useGLTF(pacmanPath)
  const { actions } = useAnimations(animations, meshRef)
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()

  useEffect(() => {
    actions["PACMAN EAT"]?.play()

  })

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateY(delta * rotationSpeed)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
  })

  return (
    <group 
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => onClick(meshRef.current!)}
      rotation={[Math.PI / 2, 0, 0]} ref={meshRef} dispose={null}>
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
    </group>
  )
}



const Cub3DPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateZ(delta * rotationSpeed)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
  })

  return (
    <group ref={meshRef} 
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
      <Pumpkin radius={radius}/>
      <mesh>
        <sphereGeometry args={[radius, detail * 16, detail * 8]} />
        <meshStandardMaterial color={"#303030"}/>
      </mesh>
    </group>
  )
}

const Pumpkin: FC<{radius: number}> = ({radius}) => {
  const { nodes } = useGLTF(pumpkinPath)
  const ref = useRef<Object3D>(null)
  const shaderRef = useRef<any>(null)

  useFrame((_state, delta) => {
    if (shaderRef.current)
    {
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
    <mesh geometry={nodes.Pumpkin.geometry} dispose={null} ref={ref} rotation={[Math.PI / 2,  0, 0]}>
      {/* <meshStandardMaterial color={"#FF0000"}/> */}
      <scanMaterial ref={shaderRef}/>
      {/* <Geometry>
        <Base geometry={nodes.Pumpkin.geometry}/>
        <Cutter radius={radius} onRotate={() => ref.current?.rotation.set(randomRot(), randomRot(), randomRot())}/>
      </Geometry> */}
    </mesh>
  )
}

const randomRot = () => {
  return Math.random() * 360;
}

const circleSizeFunc = (x: number) => {
  if (x <= -0.5 || x >= 0.5) {
    return 0
  }
  return Math.sqrt(1 - 4 * x * x)
}

const MiniRTPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()
  const shaderRef = useRef<any>(null)
  const ref = useRef<Object3D>(null)
  const [currentShape, setCurrentShape] = useState(0);
  const shapes_len = 4;
  const scannerRef = useRef<Object3D>(null)

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateZ(delta * rotationSpeed)
      // meshRef.current.rotateY(delta * 0.5)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
    // if (ref.current) {
    //   ref.current.rotateZ(delta * 0.5)
    // }

    if (shaderRef.current)
    {
      if (shaderRef.current.uH <= -1) {
        ref.current?.rotation.set(randomRot(), randomRot(), randomRot())
        shaderRef.current.uH = 0.6
        scannerRef.current?.position.set(0, shaderRef.current.uH, 0);
        setCurrentShape(curr => (curr + 1) % shapes_len)
      }
      shaderRef.current.uH -= delta * 0.2
      scannerRef.current?.position.set(0, shaderRef.current.uH, 0);
      if (scannerRef.current?.position.y)
      {
        let size = circleSizeFunc(scannerRef.current?.position.y)
        scannerRef.current?.scale.set(size, size, 0)
      }
      // scannerRef.current.
    }
  })
  const { camera } = useThree();
  return (
    <group ref={meshRef}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
      <mesh>
          <sphereGeometry  args={[radius]}/>
          <meshMatcapMaterial transparent opacity={0.2} color={"#FF5050"}/>
          {/* <MeshTransmissionMaterial transparent/> */}
          <Outlines transparent thickness={4} color={"#FF5050"}/>
      </mesh>
      <group ref={ref}>
        <mesh>
          {currentShape === 0 && <coneGeometry args={[radius / 2, radius * 0.9]}/>}
          {currentShape === 1 && <sphereGeometry args={[radius * 0.7]}/>}
          {currentShape === 2 && <cylinderGeometry args={[radius / 2, radius / 2, 0.5]}/>}
          {currentShape === 3 && <boxGeometry args={[radius, radius, radius]}/>}
          <dottedScanMaterial side={DoubleSide} color={[1, 0.3, 0.3]} cameraPosition={camera.position} ref={shaderRef}/>
        </mesh>
        <mesh renderOrder={-1} rotation={[Math.PI/2, 0, 0]} ref={scannerRef}>
          <circleGeometry args={[radius]}/>
          <meshBasicMaterial side={DoubleSide} transparent opacity={0.2}  color={"#FFFFFF"}/>
        </mesh>
      </group>
    </group>
  )
}

const TranscendencePlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()
  const rightPaddleRef = useRef<Mesh>(null)
  const leftPaddleRef = useRef<Mesh>(null)
  const { nodes, materials } = useGLTF(pingpongPath)

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotateZ(delta * rotationSpeed)
      meshRef.current.scale.lerp(scale.setScalar(hovered ? 1.2 : 1), 10 * delta)
    }
  })

  return (
    <group ref={meshRef}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
        <mesh geometry={nodes.Table.geometry}  rotation={[Math.PI/2, 0, 0]}>
          {/* <icosahedronGeometry args={[radius, detail]} /> */}
          <meshStandardMaterial map={materials.PingPong.map}/>
        </mesh>
        <Racketta geometry={nodes.RightRaketta.geometry} ref={rightPaddleRef} radius={0.56} planetRef={meshRef}/>
        <Ball rightPaddleRef={rightPaddleRef} leftPaddleRef={leftPaddleRef} radius={0.55}/>
        <Racketta geometry={nodes.LeftRaketta.geometry} ref={leftPaddleRef} side={-1} radius={0.56} planetRef={meshRef}/>
    </group>
  )
}

const Racketta: FC<{geometry: BufferGeometry, radius: number, ref: RefObject<Mesh | null>, planetRef: RefObject<Mesh | null>, side?: number}> = ({geometry, radius, planetRef, ref, side = 1}) => {
  const changeTime = 2;
  const matRef = useRef<MeshBasicMaterial>(null)
  const paddleAngleSpan = Math.PI / 8;
  let accTime = 0;
  let dir = 1;
  const refLol = useRef<Object3D>(null);

  useFrame((_state, delta) => {
    if (ref.current && planetRef.current) {
      accTime += delta;
      if (accTime > changeTime) {
        accTime = 0;
        dir = Math.random() > 0.5 ? 1 : -1;
      }
      ref.current.rotateZ(dir * side * delta)
      // ref.current.rotateOnWorldAxis(planetRef.current.position, dir * side * delta)
      if (ref.current.rotation.z >= (Math.PI / 2 - paddleAngleSpan * 2) || ref.current.rotation.z < -(Math.PI / 2 - paddleAngleSpan * 2))
      {
        dir *= -1
        ref.current.rotateZ(dir * side * delta)
        // ref.current.rotateOnWorldAxis(planetRef.current.position, dir * side * delta)
      }

      // if (matRef.current)
      // {
      //   if (inCollisionRange(ref.current.rotation.z, Math.PI / 16))
      //   {
      //     matRef.current.color.set("#FF2020")
      //   }
      //   else
      //     matRef.current.color.set("#FF8080")
      // }

      // ref.current.rotate
      // ref.current.position.set(side * Math.abs(radius * Math.cos(dir * time)), radius * Math.sin(dir * time), 0)
      // if (planetRef.current)
      //   ref.current.lookAt(planetRef.current.position)
    }
  })


  return (
    <group ref={ref}>
      <Trail
          width={0.9} // Width of the line
          color={"#FFFFFF"} // Color of the line
          length={7.5} // Length of the line
          decay={1} // How fast the line fades away
          local={false} // Wether to use the target's world or local positions
          stride={0} // Min distance between previous and current point
          interval={1} // Number of frames to wait before next calculation
          attenuation={(width) => width} // A function to define the width in each point along it.
        >
      <mesh  scale={0.8} position={[side * radius, 0, 0]} rotation={[Math.PI/2, 0, 0]} geometry={geometry} >
        {/* <boxGeometry args={[0.05, 0.2, 0.05]}/> */}
        <meshStandardMaterial ref={matRef} color={"#0166c0"}/>
      </mesh>
      </Trail>
    </group>
  )
}

function inCollisionRange(rot: number, close: number = Math.PI / 24): boolean {
  if (Math.abs(rot - 0) <= close)
    return true
  if (Math.abs(rot - Math.PI) <= close)
    return true
  return false;
}

const Ball: FC<{radius: number, rightPaddleRef: RefObject<Mesh | null>, leftPaddleRef: RefObject<Mesh | null>}> = ({radius, rightPaddleRef, leftPaddleRef}) => {
  const ref = useRef<Mesh>(null)
  const matRef = useRef<MeshBasicMaterial>(null)
  let dir = 1;

  const collide = (delta: number) =>  {
    if (ref.current)
    {
      dir *= -1
      matRef.current?.color.set("#FF5050")
      while (inCollisionRange(ref.current.rotation.y))
        ref.current.rotateY(dir * delta)
      matRef.current?.color.set("#FFFFFF")
    }
  }

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotateY(dir * delta)

      if (matRef.current && rightPaddleRef.current && leftPaddleRef.current)
      {
        if (inCollisionRange(ref.current.rotation.y))
        {

          // THIS DOESN'T work !
          let inRight = Math.abs(ref.current.rotation.x) < Math.PI / 2

          if (inRight)
          {
            console.log("in right!")
            // matRef.current.color.set("#FF0000")
            if (inCollisionRange(rightPaddleRef.current.rotation.z, Math.PI / 16))
            {
              console.log("Collide with right!")
              collide(delta)
            }
          }
          else
          {
            console.log("in left!")
            // matRef.current.color.set("#00FF00")
            if (inCollisionRange(leftPaddleRef.current.rotation.z, Math.PI / 16))
            {
              console.log("Collide with left!")
              collide(delta)
            }
          }

          // dir *= -1
          // ref.current.rotateY(dir * delta)
          // matRef.current.color.set("#FF2020")
        }
        // else
        //   matRef.current.color.set("#FFFFFF")
      }

      // ref.current.position.set(radius * Math.cos(time), 0, radius * Math.sin(time))
    }
  })

  return (
    <group ref={ref}>
      <Trail
          width={0.5} // Width of the line
          color={"white"} // Color of the line
          length={2.5} // Length of the line
          decay={1} // How fast the line fades away
          local={false} // Wether to use the target's world or local positions
          stride={0} // Min distance between previous and current point
          interval={1} // Number of frames to wait before next calculation
          attenuation={(width) => width} // A function to define the width in each point along it.
        >
        <mesh position={[radius, 0, 0]} >
          <sphereGeometry args={[0.03]}/>
          <meshStandardMaterial ref={matRef} color={"#FFFFFF"}/>
        </mesh>
      </Trail>
    </group>
  )
}

export {
  GrayPlanet,
  FdfPlanet,
  FractolPlanet,
  SoLongPlanet,
  Cub3DPlanet,
  MiniRTPlanet,
  TranscendencePlanet
}