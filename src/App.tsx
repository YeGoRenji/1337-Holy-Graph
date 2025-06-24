// import { useState } from 'react'
import { Environment, Float, Html, OrbitControls, Stars } from '@react-three/drei'
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber'
import HolyGraph3D from './HolyGraph3D'
import { CSSProperties, FC, Suspense, useEffect, useRef, useState } from 'react'
import ScanMaterial from './materials/ScanMaterial'
import DottedScanMaterial from './materials/DottedScanMaterial'
import FractalMaterial from './materials/FractalMaterial'
import { BrightnessContrast, ChromaticAberration, EffectComposer } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { LightspeedEffect } from './components/LightSpeed'
import { PlanetProps } from './Planets'
import { MathUtils, Mesh, Vector3 } from 'three'
import { SelectedPlanet, SelectPlanetContext, useSelectPlanetContext } from './context/selectPlanetContext'
import { easing } from 'maath'
import Button from './components/Button'
import hdriPath from './assets/hdri/galaxy.hdr'
import { PlanetInfo } from './PlanetData'

extend({ ScanMaterial })
extend({ DottedScanMaterial })
extend({ FractalMaterial })

const thingiesPos: [x: number, y: number, z: number][] = [
  [0.5, 0.5, -0.2],
  [0.7, 0.5, -0.2],
  [0.9, 0.3, -0.2]
]

function LandingOnPlanet({ Planet, planetInfo }: { Planet: FC<PlanetProps>, planetInfo: PlanetInfo }) {
  const { camera } = useThree()
  const ref = useRef<Mesh>(null)

  useEffect(() => {
    camera.position.set(0.5, 0.175, 0.6)
    camera.lookAt(0, 0, -1000);
  })

  return (
    <group>
      <Planet meshRef={ref} hoverText={''} radius={0.5} detail={8} rotationSpeed={0.2} />
      {
        planetInfo.floatingObjs.map((Thingie, index) => (
          <Float floatIntensity={1} position={thingiesPos[index]} floatingRange={[-0.05, 0.05]} rotationIntensity={5}>
            <Thingie/>
          </Float>
        ))
      }
      {/* <Float floatIntensity={1} position={[0.5, 0.5, -0.2]} floatingRange={[-0.05, 0.05]} rotationIntensity={2}>
        <mesh scale={0.1}>
          <coneGeometry args={[0.5]}/>
          <meshBasicMaterial wireframe/>
        </mesh>
      </Float>
      <Float floatIntensity={1} position={[0.7, 0.5, -0.2]} floatingRange={[-0.05, 0.05]} rotationIntensity={2}>
        <mesh scale={0.1}> 
          <boxGeometry />
          <meshBasicMaterial wireframe/>
        </mesh>
      </Float>
      <Float floatIntensity={1} position={[0.9, 0.3, -0.2]} floatingRange={[-0.05, 0.05]} rotationIntensity={2}>
        <mesh scale={0.1}> 
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial wireframe/>
        </mesh>
      </Float> */}
    </group>
  )
}

const defaultTextStyle: CSSProperties = {
  color: 'white',
  fontFamily: 'pixel',
  fontSize: 25
}

function RightBar() {
  const { setSelectedPlanet, selectedPlanet } = useSelectPlanetContext();

  return (
    <div
      style={{
        padding: '25px 25px',
        height: '100vh',
        width: '25vw',
        top: 0,
        right: 0,
        position: 'fixed',
        backgroundColor: '#50505020',
        zIndex: 2,
        display: "grid",
        gridTemplateRows: "80% auto"
      }}
    >
      <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
        <h1 style={{ ...defaultTextStyle, fontSize: 50, fontFamily: 'pixel-bold' }}>&gt; {selectedPlanet?.planetInfo.name}</h1>
        <p style={{ ...defaultTextStyle }}>{selectedPlanet?.planetInfo.description}</p>
        <div style={{...defaultTextStyle}}>
          <h2 style={{ fontSize: 35, fontFamily: 'pixel-bold' }}>Skills:</h2>
          <div style={{fontSize: 20, display: 'flex', flexWrap: 'wrap', gap: 20}}>
            {selectedPlanet?.planetInfo.skills.map(skill => (
              <div style={{backgroundColor: 'white', color: '#101018', padding: '5px 10px'}}>{skill}</div>
            ))}
          </div>
          <div style={{marginTop: '1rem'}}>
            <h2 style={{ fontSize: 35, fontFamily: 'pixel-bold' }}>Examples: </h2>
            <div style={{overflowY: 'scroll', height: '800px'}}>
              {selectedPlanet?.planetInfo.videos.map(
                (file) => <video loop muted autoPlay width="100%" src={`/videos/${file}`}/>
              )}
            </div>
          </div>
          {/* <div>
            <Button style={{width: '100px'}}>Example 1</Button>
          </div> */}
        </div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <Button
          onClick={() => {
            setSelectedPlanet(null)
            // setTravelling(true)
          }}
          >
          Back
        </Button>
      </div>
    </div>
  )
}

function App() {
  const [selectedPlanet, setSelectedPlanet] = useState<SelectedPlanet>(null)
  const [isTravelling, setTravelling] = useState<boolean>(false);

  return (
    <>
      <SelectPlanetContext.Provider value={{selectedPlanet, setSelectedPlanet, setTravelling, isTravelling}}>
        {!isTravelling && selectedPlanet && <RightBar/>}
      </SelectPlanetContext.Provider>
      <Canvas style={{ height: '100vh', background: '#101018' }}>

        <color attach="background" args={['#101018']} />

        <Suspense fallback={<Html center style={{fontSize: 50, color: "white", fontFamily: 'pixel'}}>Loading...</Html>}>

          <Environment
            files={hdriPath}
            background
            blur={0.4}
            backgroundIntensity={0.5}
          />

          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <ambientLight intensity={1} />
          <spotLight position={[100, 100, 0]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />

          <SelectPlanetContext.Provider value={{selectedPlanet, setSelectedPlanet, setTravelling, isTravelling}}>

            {(!isTravelling && selectedPlanet) ? <LandingOnPlanet Planet={selectedPlanet.planet} planetInfo={selectedPlanet.planetInfo}  /> : 
              <HolyGraph3D />
            }

            <PostProcessing/>
          </SelectPlanetContext.Provider>

          <OrbitControls
            enabled={selectedPlanet === null}
            minPolarAngle={Math.PI/4}
            maxPolarAngle={Math.PI/4 + Math.PI/8}
            minDistance={2}
            maxDistance={40}
            enablePan={false}
            makeDefault
          />
        </Suspense>
      </Canvas>
    </>
  )
}

function PostProcessing({p = new Vector3()}: {p?: Vector3}) {
  const [travelEffectParam, setTravelEffectParam] = useState(0);
  const {setSelectedPlanet, setTravelling, isTravelling, selectedPlanet} = useSelectPlanetContext();

  useFrame((state, delta) => {
    if (isTravelling && travelEffectParam < 1) {
      setTravelEffectParam((prev) => MathUtils.clamp(prev + delta / 2, 0, 1));
      // console.log(travelEffectParam);
      if (selectedPlanet && selectedPlanet.mesh !== null) {
        // selectedPlanet.mesh.localToWorld(p.set(0, 0, 0))
        // state.c
        p = p.subVectors(state.camera.position, selectedPlanet.mesh.position).setLength(0.5)
        p.add(selectedPlanet.mesh.position)
        easing.damp3(state.camera.position, p, 0.4, delta / 2);
        easing.dampLookAt(state.camera, selectedPlanet.mesh.position, 0.4, delta / 2);
      }
    } else if (isTravelling) {
      console.log("Finished");
      setTravelling(false);
    } else {
      setTravelEffectParam((prev) => MathUtils.clamp(prev - delta / 2, 0, 1));
    }
  });

  return (
    <EffectComposer>
      <LightspeedEffect speed={5} scale={travelEffectParam * 0.04} blendFunction={BlendFunction.ADD} />
      <BrightnessContrast 
        contrast={travelEffectParam > 0.7 ? -(travelEffectParam - 0.7) / 0.3 : 0}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={[travelEffectParam * 0.002, travelEffectParam * 0.002]}
      />
    </EffectComposer>
  );
}


// <LightspeedEffect
// speed={speed}
// intensity={intensity}
// colorShift={colorShift}
// blendFunction={BlendFunction.SCREEN}
// />

export default App
