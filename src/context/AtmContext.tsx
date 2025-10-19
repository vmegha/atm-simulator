import React, { createContext, useReducer } from "react";
import { atmReducer, INITIAL_STATE } from "../reducers/atmReducer";
import type { ATMContextType } from "../types/atm";

/**
 * ATMContext
 * -----------
 * This context provides the global ATM state and dispatch function
 * to all child components using React Context API.
 * 
 * The generic type ATMContextType ensures proper TypeScript type safety.
 * The initial value is undefined, and a provider must wrap consuming components.
 */
const ATMContext = createContext<ATMContextType | undefined>(undefined);

/**
 * ATMProvider Component
 * ---------------------
 * Wraps the application (or a subtree) to provide ATM state and dispatch.
 * 
 * Uses useReducer to manage all ATM-related state transitions.
 * - `state` holds the current ATM state
 * - `dispatch` allows components to send actions to the reducer
 * 
 * Props:
 * - children: React nodes that will consume the context
 */
export const ATMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(atmReducer, INITIAL_STATE);
    return (
        <ATMContext.Provider value={{ state, dispatch }}>
            {children}
        </ATMContext.Provider>
    );
};

/**
 * Default export: the ATMContext object itself
 * Components can use `useContext(ATMContext)` to access state and dispatch.
 */
export default ATMContext;