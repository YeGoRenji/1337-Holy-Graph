export type PlanetInfo = {
  name: string,
  description: string
}
type PlanetData = Record<string, PlanetInfo>

export const planetData: PlanetData = {
  fdf: {
    name: "FdF",
    description: "Learn how 3D to 2D projection works by creating a wireframe of any object"
  }
}