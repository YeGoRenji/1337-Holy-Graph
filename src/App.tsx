// import { useState } from 'react'

import { Helper, OrbitControls, Sphere, Wireframe } from "@react-three/drei"
import { Canvas, useFrame } from "@react-three/fiber"
import HolyGraph3D from "./HolyGraph3D"
import { BoxHelper } from "three"
import { Suspense } from "react"




// type BoxProps = {
//   position: Vector3Tuple
// }

// function Box(props: BoxProps) {
//   // This reference gives us direct access to the THREE.Mesh object
//   const ref = useRef<Mesh>(null)
//   // Hold state for hovered and clicked events
//   const [hovered, hover] = useState(false)
//   const [clicked, click] = useState(false)
//   // Subscribe this component to the render-loop, rotate the mesh every frame
//   useFrame((_state, delta) => {
//     ref.current?.rotateX(delta)
//   })
//   // Return the view, these are regular Threejs elements expressed in JSX
//   return (
//     <mesh
//       {...props}
//       ref={ref}
//       scale={clicked ? 1.5 : 1}
//       onClick={(event) => click(!clicked)}
//       onPointerOver={(event) => hover(true)}
//       onPointerOut={(event) => hover(false)}>
//       <boxGeometry args={[1, 1, 1]} />
//       <meshStandardMaterial color={hovered ? 'hotpink' : 'orange'} />
//     </mesh>
//   )
// }

function App() {

  return (
    <>
      <Canvas style={{height: "100vh", backgroundColor: "#000000"}}>
        <ambientLight intensity={5}/>
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI}>
          <Helper type={BoxHelper} args={['royalblue']} />
        </spotLight>
        {/*
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} /> */}

        <Suspense fallback={null}>
          <HolyGraph3D/>
        </Suspense>

        <OrbitControls
          minDistance={2}
          maxDistance={69}
          enablePan={false}
          makeDefault
        />
      </Canvas>
    </>
  )
}

export default App
