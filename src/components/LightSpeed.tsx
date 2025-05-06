import React, { forwardRef, useMemo } from 'react'
import { Uniform, WebGLRenderer, WebGLRenderTarget, Vector2 } from 'three'
import { Effect } from 'postprocessing'

const fragmentShader = `
uniform float time;
uniform float intensity;
uniform float scale;
uniform float speed;

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec2 cuv = vec2(length(uv - 0.5) * scale, atan(uv.y - 0.5,uv.x - 0.5));
  
  float _time = time * speed;

  //Stars
  float offset = .1*sin(cuv.y*10.-_time*.6)*cos(cuv.y*48.+_time*.3)*cos(cuv.y*3.7+_time);
  vec3 rays = vec3(sin(cuv.y*150.+_time)*.5+.5)* 
  vec3(sin(cuv.y*80.-_time*0.6)*.5+.5)*
  vec3(sin(cuv.y*45.+_time*0.8)*.5+.5)*
  vec3(1.-cos(cuv.y+22.*_time-pow(cuv.x+offset,.3)*60.))*
  vec3(cuv.x*2.);

  // Output to screen
  outputColor = vec4(rays.rg*.7,rays.b, intensity);
}
`

// Effect implementation
export class LightspeedEffectImpl extends Effect {
  constructor({ 
    scale = 1.0, 
    intensity = 1.0,
    speed = 1.0,
    blendFunction = undefined
  } = {}) {
    super('LightspeedEffect', fragmentShader, {
      blendFunction,
      uniforms: new Map([
        ['time', new Uniform(0)],
        ['scale', new Uniform(scale)],
        ['speed', new Uniform(speed)],
        ['intensity', new Uniform(intensity)]
      ]),
    })
  }

  update(renderer: WebGLRenderer, inputBuffer: WebGLRenderTarget, deltaTime: number): void {
    this.uniforms.get('time')!.value += deltaTime;
  }
}

// Effect component props
interface LightspeedEffectProps {
  scale?: number;
  intensity?: number;
  speed?: number;
  blendFunction?: any;
}

// Effect component
export const LightspeedEffect = forwardRef<unknown, LightspeedEffectProps>(
  ({ scale = 1.0, speed = 1.0, intensity = 1.0, blendFunction }, ref) => {
    const effect = useMemo(() => new LightspeedEffectImpl({
      scale,
      intensity,
      speed,
      blendFunction
    }), [scale, speed, intensity, blendFunction])
    
    return <primitive ref={ref} object={effect} dispose={null} />
  }
)