// import { useState } from 'react'
import { Helper, OrbitControls, PivotControls, Sphere, Stars, Wireframe } from "@react-three/drei"
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber"
import HolyGraph3D from "./HolyGraph3D"
import { Suspense, useEffect, useRef } from "react"
import ScanMaterial from "./materials/ScanMaterial"
import DottedScanMaterial from "./materials/DottedScanMaterial"
import FractalMaterial from "./materials/FractalMaterial"
import { ChromaticAberration, DotScreen, EffectComposer, Scanline, Vignette } from "@react-three/postprocessing"
import { BlendFunction } from 'postprocessing'
import { LightspeedEffect } from "./components/LightSpeed"
import { folder, useControls } from 'leva'
import { Cub3DPlanet, FractolPlanet, MiniRTPlanet, SoLongPlanet } from "./Planets"
import { Mesh } from "three"


extend({ ScanMaterial })
extend({ DottedScanMaterial })
extend({ FractalMaterial })

function LandingOnPlanet()
{
  const {camera} = useThree();
  const ref = useRef<Mesh>(null);

  useEffect(() => {

    camera.position.set(0.5, 0.175, 0.6)

  });


  return (
    <group rotation={[-Math.PI/2, 0, 0]}>
      <Cub3DPlanet meshRef={ref} meshProps={{
        position: 0
      }} hoverText={""} onClick={function (mesh: Mesh): void {}} radius={0.5} detail={1} rotationSpeed={0}/>
    </group>
  );
}

function App() {
  const leva = useControls({
    t: {value: 0, min: 0, max: 1, label: 'Test' }
  });
  return (
    <>
      <Canvas style={{height: "100vh"}}>
        <color attach="background" args={['#101018']} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        <ambientLight intensity={1}/>
        <spotLight position={[100, 100, 0]}  angle={0.15} penumbra={1} decay={0} intensity={Math.PI}/>
        {/* <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} /> */}

        <Suspense fallback={null}>
          <HolyGraph3D/>
          {/* <LandingOnPlanet/> */}
        </Suspense>
        <EffectComposer>
          <LightspeedEffect {...leva} scale={leva.t * 0.04} blendFunction={BlendFunction.ADD}/>
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL} // blend mode
            offset={[leva.t * 0.001, leva.t * 0.001]} // color offset
          />
        </EffectComposer>
        
        <OrbitControls
          // enabled={false}
          // minDistance={2}
          enablePan={false}
          makeDefault
        />
      </Canvas>
    </>
  )
}



// <LightspeedEffect 
// speed={speed}
// intensity={intensity}
// colorShift={colorShift}
// blendFunction={BlendFunction.SCREEN}
// />

export default App