import { FC } from "react"
import { CubeFloatings, FdfFloatings, FractolFloatings, miniRTFloatings, SoLongFloatings, TransFloatings } from "./PlanetFloatings"

export type PlanetInfo = {
  name: string,
  description: string,
  skills: string[],
  videos: string[]
  floatingObjs: FC<any>[]
}

type PlanetData = Record<string, PlanetInfo>

export const planetData: PlanetData = {
  fdf: {
    name: "FdF",
    description: "Implement a wireframe rendering engine to visualize 3D data in 2D space, focusing on projection mapping.",
    skills: ["Computer graphics", "Wireframe rendering", "Projection mapping"],
    videos: ['fdf1.mp4', 'myfdf.mp4', 'fdf3.mp4'],
    floatingObjs: FdfFloatings()
  },
  minirt: {
    name: "MiniRT",
    description: "Develop a simple ray tracer to render 3D scenes, focusing on light reflection, shadows, and object interactions.",
    skills: ["Ray tracing", "3D graphics programming", "Mathematical concepts in computer graphics"],
    videos: ['miniRT1.mp4'],
    floatingObjs: miniRTFloatings()
  },
  fractol: {
    name: "Fract-ol",
    description: "Create fractal images, such as the Mandelbrot set, using graphical programming techniques.",
    skills: ["Graphics programming", "Mathematical concepts", "Optimization techniques"],
    videos: ['fractol1.mp4'],
    floatingObjs: FractolFloatings()
  },
  soLong: {
    name: "So_Long",
    description: "Develop a small 2D game using MiniLibX, covering textures, sprites, and tiles.",
    skills: ["Graphics programming", "Game development", "Event handling"],
    videos: ['so_long.mp4', 'so_long2.mp4', 'so_long3.mp4', 'so_long4.mp4', 'so_long5.mp4'],
    floatingObjs: SoLongFloatings()
  },
  cub3d: {
    name: "Cub3D",
    description: "Create a graphical application inspired by the game 'Wolfenstein 3D', focusing on ray-casting and creating a dynamic view inside a maze.",
    skills: ["Graphics programming", "Ray-casting", "Game development"],
    videos: ['Cub3D0.mp4', 'Cub3D1.mp4', 'Cub3D2.mp4', 'Cub3D3.mp4', 'Cub3D4.mp4'],
    floatingObjs: CubeFloatings()
  },
  ftTranscendence: {
    name: "Ft_Transcendence",
    description: "Recreate the classic game 'Pong'.",
    skills: ["Game development", "Graphics programming"],
    videos: ['trans1.mp4', 'trans2.mp4'],
    floatingObjs: TransFloatings()
  }
}

export enum Category {
  graphics,
  networking,
  concurrency,
  system,
  algorithmic,
  cpp,
  web
}

export const categoryToColor: Record<Category, string> = {
  [Category.graphics]: '#BF00FF',
  [Category.networking]: '#488fb5',
  [Category.concurrency]: '#ccad52',
  [Category.system]: '#6C757D',
  [Category.algorithmic]: '#cc526a',
  [Category.cpp]: '#338053',
  [Category.web]: '#2ECC71'
}