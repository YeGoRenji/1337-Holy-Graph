import { shaderMaterial } from "@react-three/drei";

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      scanMaterial: any
    }
  }
}

const ScanMaterial = shaderMaterial(
  {
    uH: 0, // height threshold
  },
  // Vertex Shader
  /* glsl */ `
    varying vec3 vPosition;
    void main() {
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment Shader
  /* glsl */ `
    uniform float uH;
    varying vec3 vPosition;
    void main() {
      float height = vPosition.y;
      if (height < uH || height > uH + 0.25) {
        discard;
      }
      gl_FragColor = vec4(1.0, 0.31, 0.31, 1.0); // orange
    }
  `
)


export default ScanMaterial;