import { shaderMaterial } from '@react-three/drei';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      fractalMaterial: any;
    }
  }
}

const FractalMaterial = shaderMaterial(
  { time: 0 },
  // Vertex Shader
  /* glsl */ `
    uniform float time;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying float vDisplacement;

    float noise(vec3 p) {
      return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453);
    }

    void main() {
      vNormal = normal;
      vPosition = position;

      float displacement = sin(position.x * 4.0 + time) * 0.1
                         + sin(position.y * 6.0 + time * 0.8) * 0.1
                         + sin(position.z * 8.0 + time * 1.2) * 0.1;

      vDisplacement = displacement / 100.0;

      vec3 displacedPosition = position + normal * displacement;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(displacedPosition, 1.0);
    }
  `,
  // Fragment Shader
  /* glsl */ `
    uniform float time;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying float vDisplacement;

    void main() {
      vec3 normalColor = normalize(vNormal);
      float glow = 0.5 + 0.5 * sin(length(vPosition) * 10.0 - time * 2.0);
      vec3 baseColor = vec3(
        0.5 + 0.5 * sin(vPosition.x * 5.0 + time),
        0.5 + 0.5 * sin(vPosition.y * 5.0 + time + 2.0),
        0.5 + 0.5 * sin(vPosition.z * 5.0 + time + 4.0)
      );
      vec3 color = baseColor + glow * 0.3 + vDisplacement * 2.0;
      gl_FragColor = vec4(color, 1.0);
    }
  `
);

export default FractalMaterial;
