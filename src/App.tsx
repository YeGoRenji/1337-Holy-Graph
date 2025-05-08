// import { useState } from 'react'
import { Helper, Html, OrbitControls, PivotControls, Sphere, Stars, Wireframe } from '@react-three/drei'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import HolyGraph3D from './HolyGraph3D'
import { FC, Suspense, useEffect, useRef, useState } from 'react'
import ScanMaterial from './materials/ScanMaterial'
import DottedScanMaterial from './materials/DottedScanMaterial'
import FractalMaterial from './materials/FractalMaterial'
import { ChromaticAberration, DotScreen, EffectComposer, Scanline, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { LightspeedEffect } from './components/LightSpeed'
import { folder, useControls } from 'leva'
import { Cub3DPlanet, FractolPlanet, MiniRTPlanet, PlanetProps, SoLongPlanet } from './Planets'
import { Mesh } from 'three'
import { SelectedPlanet, SelectPlanetContext, useSelectPlanetContext } from './context/selectPlanetContext'

extend({ ScanMaterial })
extend({ DottedScanMaterial })
extend({ FractalMaterial })

function LandingOnPlanet({ Planet }: { Planet: FC<PlanetProps> }) {
  const { camera } = useThree()
  const ref = useRef<Mesh>(null)

  useEffect(() => {
    camera.position.set(0.5, 0.175, 0.6)
    camera.lookAt(0, 0, -1000);
  })

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <Planet meshRef={ref} hoverText={''} onClick={() => {}} radius={0.5} detail={8} rotationSpeed={0.2} />
    </group>
  )
}

function RightBar() {
  const { setSelectedPlanet } = useSelectPlanetContext();

  return (
    <div style={{ height: '100vh', width: '25vw', top: 0, right: 0, position: 'fixed', fontFamily: 'pixel', backgroundColor: "#50505020", zIndex: 2}}>
      <h1 style={{color: 'white'}}>
        Hello
      </h1>
      <button onClick={() => setSelectedPlanet(null)} style={{ width: "100px", height: "50px", backgroundColor: 'white'}}>
        Back
      </button>
    </div>
  )
}

function App() {
  const leva = useControls({
    t: { value: 0, min: 0, max: 1, label: 'Test' },
  })

  const [selectedPlanet, setSelectedPlanet] = useState<SelectedPlanet>(null)

  return (
    <>
      <SelectPlanetContext.Provider value={{setSelectedPlanet}}>
        {selectedPlanet && <RightBar/>}
      </SelectPlanetContext.Provider>
      <Canvas style={{ height: '100vh' }}>
        <color attach="background" args={['#101018']} />

        <Suspense fallback={<Html center style={{fontSize: 50, color: "white", fontFamily: 'pixel'}}>Loading...</Html>}>
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <ambientLight intensity={1} />
          <spotLight position={[100, 100, 0]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />

          {selectedPlanet ? <LandingOnPlanet Planet={selectedPlanet.planet} /> : 
          <SelectPlanetContext.Provider value={{setSelectedPlanet}}>
            <HolyGraph3D />
          </SelectPlanetContext.Provider>
          }
          <EffectComposer>
            <LightspeedEffect {...leva} scale={leva.t * 0.04} blendFunction={BlendFunction.ADD} />
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL} // blend mode
              offset={[leva.t * 0.001, leva.t * 0.001]} // color offset
            />
          </EffectComposer>

          <OrbitControls
            enabled={selectedPlanet === null}
            // minDistance={2}
            enablePan={false}
            makeDefault
          />
        </Suspense>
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
