import { shaderMaterial } from "@react-three/drei";
import { DoubleSide } from "three";

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      dottedScanMaterial: any
    }
  }
}

const DottedScanMaterial = shaderMaterial(
  { uH: 0, color: [1, 1, 1], dotSize: 0.3, patternScale: 10 },
  // Vertex Shader
  /* glsl */ `
    varying vec3 vPosition;
    void main() {
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment Shader
  /* glsl */ 
  `
    uniform float uH;
    uniform vec3 color;          // Color of the dots
    uniform float dotSize;       // Radius of the dots (0.0 to 0.5 ideally)
    uniform float patternScale;  // Number of dots per screen unit

    varying vec3 vPosition;

    void main() {
      // Cull outside the scan band
      float height = vPosition.y;
      if (height < uH || height > uH + 0.5) {
        discard;
      }
      // if (height < uH) {
      //   discard;
      // }

      // Calculate UV coordinates based on screen space
      vec2 uv = gl_FragCoord.xy / patternScale;

      // Create a grid by getting fractional part of uv
      vec2 grid = fract(uv);

      // Center of each cell is (0.5, 0.5), so distance from center:
      float dist = length(grid - 0.5);

      // Create soft edge (anti-aliasing) with smoothstep
      float alpha = smoothstep(dotSize, dotSize - 0.01, dist);

      // Keep only pixels within the dot
      if (alpha < 0.01) {
        discard;
        //gl_FragColor = vec4(0.05, 0.05, 0.05, alpha);
      } else {
        gl_FragColor = vec4(color, alpha);
      }

    }
  `
)


export default DottedScanMaterial;