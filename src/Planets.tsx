import { Sphere } from "@react-three/drei"
import { useFrame, Vector3 } from "@react-three/fiber"
import { FC, RefObject, useState } from "react"
import { Mesh } from "three"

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

export {
  FdfPlanet,
  GrayPlanet
}