import { createContext, FC, useContext } from "react";
import { PlanetProps } from "../Planets";
import { Mesh } from "three";
import { PlanetInfo } from "../PlanetData";

export type SelectedPlanet = {
  planet: FC<PlanetProps>
  mesh: Mesh | null,
  planetInfo: PlanetInfo
  floatingObjs?: FC<any>[]
} | null

type SelectPlanetContextType = {
  selectedPlanet: SelectedPlanet
  setSelectedPlanet: React.Dispatch<React.SetStateAction<SelectedPlanet>>
  setTravelling: React.Dispatch<React.SetStateAction<boolean>>
  isTravelling: boolean
}

export const SelectPlanetContext = createContext<SelectPlanetContextType>({ 
  selectedPlanet: null,
  setSelectedPlanet: () => {},
  isTravelling: false,
  setTravelling: () => {}
});

export const useSelectPlanetContext = () => useContext(SelectPlanetContext);