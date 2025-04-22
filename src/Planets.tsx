import { Mask, PivotControls, Sphere, useAnimations, useMask } from "@react-three/drei"
import { useFrame, Vector3 as Vector3Type } from "@react-three/fiber"
import { FC, RefObject, useEffect, useRef, useState } from "react"
import { BackSide, BoxGeometry, MathUtils, Mesh, Object3D, RepeatWrapping, Vector3 } from "three"
import { useGLTF, useTexture, } from '@react-three/drei'
import fractolPath from './assets/models/Fractol.glb'
import fractolBaseMap from './assets/textures/MandelBrotSet.png'
import fractolDisplacement from './assets/textures/MandelBrotSetDisplacement.png'
import fractolNormal from './assets/textures/MandelBrotSetNormalMap.png'

import pacmanPath from './assets/models/PACMAN.glb'

import pumpkinPath from './assets/models/pumpkinGeometry.glb'
import { Base, Brush, Geometry, Intersection, ReverseSubtraction, Subtraction, useCSG } from "@react-three/csg"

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
        {/* <sphereGeometry  args={[hovered ? radius * 1.2 : radius]}/> */}
        <meshMatcapMaterial flatShading color={"#696969"}/>
    </mesh>
  )
}

const FractolPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);
  const scale = new Vector3()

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
  })

  return (
    <group 
      ref={meshRef} dispose={null}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
      <mesh geometry={nodes.Fractol.geometry}>
        <meshStandardMaterial color={"#FF9000"} map={colorMap} normalScale={2} displacementMap={displacement} displacementScale={0.05}  normalMap={normalMap}/>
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
      <Pumpkin/>
      <mesh>
        <sphereGeometry args={[radius, detail * 16, detail * 8]} />
        <meshStandardMaterial flatShading color={"#202020"}/>
      </mesh>
    </group>
  )
}

const Pumpkin: FC<{}> = (props) => {
  const { nodes } = useGLTF(pumpkinPath)
  const ref = useRef<Object3D>(null)
  // const { update } = useCSG()
  return (
    <mesh dispose={null} ref={ref} rotation={[Math.PI / 2,  0, 0]}>
      <meshStandardMaterial color={"#FF0000"}/>
      <Geometry>
        <Base geometry={nodes.Pumpkin.geometry}/>
        <Cutter onRotate={() => ref.current?.rotation.set(randomRot(), randomRot(), randomRot())}/>
      </Geometry>
    </mesh>
  )
}

const randomRot = () => {
  return Math.random() * 360;
}


const Cutter: FC<any> = ({onRotate}) => {
  const { update } = useCSG()
  // const scale = new Vector3()
  const ref = useRef<Brush>(null)
  const scale = new Vector3(1, 1, 1);
  // let x = 0;

  useFrame((_state, delta) => {
    // x++;
    if (ref.current) {
      // ref.current.scale.set(1, MathUtils.pingpong(_state.clock.elapsedTime, 1.8), 1)
      if (ref.current.position.y <= -0.8) 
      {
        onRotate()
        ref.current.position.set(0, 0.8, 0);
      }
      ref.current.translateY(-delta);
      update()
    }
  })

  return (
    // <PivotControls onDrag={update}>
      <Intersection position={[0, 0.8, 0]} ref={ref}>
          <boxGeometry args={[1.2,0.2,1.2]}/>
      </Intersection>
    // </PivotControls>
  )
}


export {
  GrayPlanet,
  FdfPlanet,
  FractolPlanet,
  SoLongPlanet,
  Cub3DPlanet
}