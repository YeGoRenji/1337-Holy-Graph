import { Sphere } from "@react-three/drei"
import { useFrame, Vector3 } from "@react-three/fiber"
import { FC, RefObject, useState } from "react"
import { Mesh, RepeatWrapping } from "three"
import { useGLTF, useTexture } from '@react-three/drei'
// import 'b' from 'assets'
import fractolPath from './assets/models/Fractol.glb'
import fractolBaseMap from './assets/textures/MandelBrotSet.png'
import fractolDisplacement from './assets/textures/MandelBrotSetDisplacement.png'
import fractolNormal from './assets/textures/MandelBrotSetNormalMap.png'

type PlanetProps = {
  meshRef: RefObject<Mesh | null>
  meshProps: {
    position: Vector3,
  }
  onClick: (mesh: Mesh) => void
  radius: number
  detail: number
  rotationSpeed: number
}

const FdfPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed }) => {
  const [hovered, setHovered] = useState(false);

  useFrame((_state, delta) => {
    !hovered && meshRef.current?.rotateZ(delta * rotationSpeed)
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
        <icosahedronGeometry args={[hovered ? radius * 1.2: radius, detail]} />
        {/* <Wireframe stroke="#FFFFFF"/> */}
        <meshBasicMaterial wireframe color={hovered ? "#FFAAAA" : "#FFFFFF"} />
      </mesh>

    </group>
  )
}

const GrayPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);

  useFrame((_state, delta) => {
    meshRef.current?.rotateZ(delta * rotationSpeed)
  })

  return (
    <mesh ref={meshRef}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
        {/* <icosahedronGeometry args={[radius, detail]} /> */}
        <sphereGeometry  args={[hovered ? radius * 1.2 : radius]}/>
        {/* <meshStandardMaterial color={"#505050"}/> */}
        {/* <meshBasicMaterial color={"#505050"}/> */}
        <meshMatcapMaterial color={"#696969"}/>
    </mesh>
  )
}

const FractolPlanet: FC<PlanetProps> = ({meshRef, meshProps, onClick, radius, detail, rotationSpeed}) => {
  const [hovered, setHovered] = useState(false);

  const { nodes } = useGLTF(fractolPath)
  const [colorMap, displacement, normalMap] = useTexture([
    fractolBaseMap,
    fractolDisplacement,
    fractolNormal
  ], (textures) => {
    textures.forEach((texture) => texture.wrapS = RepeatWrapping)
  })

  useFrame((_state, delta) => {
    meshRef.current?.rotateZ(delta * rotationSpeed)
  })

  return (
    <group 
      ref={meshRef} dispose={null}
      onPointerEnter={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      >
      <mesh geometry={nodes.Fractol.geometry} scale={hovered ? 1.2 : 1}>
        <meshStandardMaterial color={"#FF9000"} map={colorMap} normalScale={2} displacementMap={displacement} displacementScale={0.05}  normalMap={normalMap}/>
      </mesh>
    </group>
  )
}

export {
  GrayPlanet,
  FdfPlanet,
  FractolPlanet
}