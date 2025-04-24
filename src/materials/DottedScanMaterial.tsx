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
uniform vec3 color;
uniform float dotSize;
uniform float patternScale;

varying vec3 vPosition;

void main() {
  // Cull outside scan band
  float height = vPosition.y;
  if (height < uH || height > uH + 0.5) {
    discard;
  }

  // Convert position to spherical coordinates
  float r = length(vPosition.xz); // radial distance in the XZ plane
  float theta = atan(vPosition.z, vPosition.x); // angle around Y axis
  float phi = acos(vPosition.y / length(vPosition)); // angle from Y axis

  // Map theta and phi into a grid
  vec2 grid = vec2(theta, phi) * patternScale;

  // Generate the repeating pattern by fracturing the grid values
  vec2 cell = fract(grid);

  // Calculate distance to the center of each cell
  float dist = length(cell - 0.5);

  // Create a smooth step for the dot edges
  float alpha = smoothstep(dotSize, dotSize - 0.01, dist);

  if (alpha < 0.01) {
    discard;
  }

  // Final color with transparency based on alpha
  gl_FragColor = vec4(color, alpha);
}

  `
)


export default DottedScanMaterial;