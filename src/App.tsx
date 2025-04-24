// import { useState } from 'react'

import { Helper, OrbitControls, Sphere, Stars, Wireframe } from "@react-three/drei"
import { Canvas, extend, useFrame } from "@react-three/fiber"
import HolyGraph3D from "./HolyGraph3D"
import { Suspense } from "react"
import ScanMaterial from "./materials/ScanMaterial"
import DottedScanMaterial from "./materials/DottedScanMaterial"
import FractalMaterial from "./materials/FractalMaterial"

extend({ ScanMaterial })
extend({ DottedScanMaterial })
extend({ FractalMaterial })

function App() {

  return (
    <>
      <Canvas style={{height: "100vh", backgroundColor: "#000000"}}>
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <ambientLight intensity={5}/>
        {/* <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI}> */}
          {/* <Helper type={BoxHelper} args={['royalblue']} /> */}
        {/* </spotLight> */}
        {/*
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} /> */}

        <Suspense fallback={null}>
          <HolyGraph3D/>
        </Suspense>

        <OrbitControls
          // minDistance={2}
          enablePan={false}
          makeDefault
        />
      </Canvas>
    </>
  )
}

export default App