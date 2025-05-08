import { createContext, FC, useContext } from "react";
import { PlanetProps } from "../Planets";

export type SelectedPlanet = {
  planet: FC<PlanetProps>
} | null

type SelectPlanetContextType = {
  setSelectedPlanet: React.Dispatch<React.SetStateAction<SelectedPlanet>>
}

export const SelectPlanetContext = createContext<SelectPlanetContextType>({ setSelectedPlanet: () => {} });

export const useSelectPlanetContext = () => useContext(SelectPlanetContext);