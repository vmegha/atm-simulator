import { useContext } from "react";
import ATMContext from "../context/AtmContext";
import type { ATMContextType } from "../types/atm";

export const useATMContext = (): ATMContextType => {
    const context = useContext(ATMContext);
    if (!context) throw new Error("useATMContext must be used within ATMProvider");
    return context;
};
