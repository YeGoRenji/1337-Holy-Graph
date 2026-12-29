# 1337 Holy Graph

The 42 curriculum as a small solar system you can fly through, built with three.js and React.

The Holy Graph is the map that 42 students follow from their first project to their last. Here every project is a planet, every circle of the curriculum is an orbit, and libft sits in the middle where the sun would be.

![The Holy Graph seen from above, with each project as a planet on its orbit](docs/screenshot.png)

## What it does

- 29 projects: libft in the centre and the other 28 on 6 orbits, out to ft_transcendence. Projects from the same step circle each other on a smaller orbit of their own.
- Six graphics and game projects have a planet that shows what the project is about:

| Planet | How it looks |
| --- | --- |
| FdF | A wireframe icosphere |
| fract-ol | A Mandelbrot planet with displacement and normal maps |
| so_long | An animated, skinned Pac-Man |
| cub3D | A dark sphere with a red scan line that reveals a shape in slices |
| miniRT | A glass ball where a scanner draws a cone, sphere, cylinder and cube in dots |
| ft_transcendence | A ping pong table wrapped around a ball, with paddles that play on their own |

- Click one of those six and the camera travels to it through a light speed effect, then lands next to a panel with the project's description, skills and videos.
- The other projects are coloured by topic (networking, concurrency, system, algorithmic, OOP), and you can filter them.

## Shaders

The GLSL is written by hand and lives next to the components that use it:

- **Light speed** (`src/components/LightSpeed.tsx`): a full screen post-processing effect. It works in polar coordinates around the centre of the screen and multiplies several sine waves of the angle to get streaks that rush outwards. It is blended with chromatic aberration and a contrast fade during the trip.
- **Scan** (`src/materials/ScanMaterial.tsx`): keeps only a thin horizontal band of a mesh and discards the rest. The band moves down, then the mesh gets a new random rotation.
- **Dotted scan** (`src/materials/DottedScanMaterial.tsx`): the same band, but the surface is mapped to spherical coordinates and cut into a grid of round dots.

There is also a displaced, animated colour material in `src/materials/FractalMaterial.tsx` from an earlier version of the fract-ol planet. It is not used at the moment.

## Run it

You need Node.js 18, 20, or 22 and later.

```bash
git clone https://github.com/YeGoRenji/1337-Holy-Graph.git
cd 1337-Holy-Graph
npm ci
npm run dev
```

Then open http://localhost:5173. `npm run build` makes a production build in `dist/`.

Only the FdF demo video is in the repo, so the video area of the other planets stays empty.

## Controls

| Input | Action |
| --- | --- |
| Drag | Orbit the camera |
| Scroll | Zoom |
| Hover a planet | Show its name |
| Click one of the six special planets | Travel to it |
| Back | Return to the graph |
| Double click a video | Full screen |
| Always Show Text (top right panel) | Keep every name visible |

## Built with

[three.js](https://threejs.org), [React Three Fiber](https://github.com/pmndrs/react-three-fiber), [drei](https://github.com/pmndrs/drei), [react-postprocessing](https://github.com/pmndrs/react-postprocessing), [maath](https://github.com/pmndrs/maath), [leva](https://github.com/pmndrs/leva), TypeScript and Vite.

## Credits

- Font: [10 Pixel](https://github.com/magictype/10-pixel) by Jaikishan Patel, SIL Open Font License 1.1.
- Pac-Man belongs to Bandai Namco. This is a fan-made student project with no link to them.
