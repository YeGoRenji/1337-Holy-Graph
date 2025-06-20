export type PlanetInfo = {
  name: string,
  description: string,
  skills: string[],
  videos: string[]
}

type PlanetData = Record<string, PlanetInfo>

export const planetData: PlanetData = {
  fdf: {
    name: "FdF",
    description: "Implement a wireframe rendering engine to visualize 3D data in 2D space, focusing on projection mapping.",
    skills: ["Computer graphics", "Wireframe rendering", "Projection mapping"],
    videos: ['myfdf.mp4','myfdf.mp4','myfdf.mp4','myfdf.mp4','myfdf.mp4','myfdf.mp4']
  },
  minirt: {
    name: "MiniRT",
    description: "Develop a simple ray tracer to render 3D scenes, focusing on light reflection, shadows, and object interactions.",
    skills: ["Ray tracing", "3D graphics programming", "Mathematical concepts in computer graphics"],
    videos: []
  },
  fractol: {
    name: "Fract-ol",
    description: "Create fractal images, such as the Mandelbrot set, using graphical programming techniques.",
    skills: ["Graphics programming", "Mathematical concepts", "Optimization techniques"],
    videos: []
  },
  soLong: {
    name: "So_Long",
    description: "Develop a small 2D game using MiniLibX, covering textures, sprites, and tiles.",
    skills: ["Graphics programming", "Game development", "Event handling"],
    videos: []
  },
  cub3d: {
    name: "Cub3D",
    description: "Create a graphical application inspired by the game 'Wolfenstein 3D', focusing on ray-casting and creating a dynamic view inside a maze.",
    skills: ["Graphics programming", "Ray-casting", "Game development"],
    videos: []
  },
  ftTranscendence: {
    name: "Ft_Transcendence",
    description: "Recreate the classic game 'Pong'.",
    skills: ["Game development", "Graphics programming"],
    videos: []
  }
}
