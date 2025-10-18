import React, { createContext, useReducer } from "react";
import { atmReducer, INITIAL_STATE } from "../reducers/atmReducer";
import type { ATMContextType } from "../types/atm";


const ATMContext = createContext<ATMContextType | undefined>(undefined);

export const ATMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(atmReducer, INITIAL_STATE);
    return (
        <ATMContext.Provider value={{ state, dispatch }}>
            {children}
        </ATMContext.Provider>
    );
};

export default ATMContext;