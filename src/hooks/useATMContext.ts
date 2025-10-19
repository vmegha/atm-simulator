import { useContext } from "react";
import ATMContext from "../context/AtmContext";
import type { ATMContextType } from "../types/atm";

/**
 * Custom hook: useATMContext
 * ---------------------------
 * Provides easy access to the ATMContext for any functional component.
 * 
 * This hook abstracts away the useContext call and ensures type safety.
 * 
 * Usage:
 * ```ts
 * const { state, dispatch } = useATMContext();
 * ```
 * 
 * Throws an error if used outside of ATMProvider to prevent undefined context usage.
 * 
 * Returns:
 * - `state`: The current ATM state
 * - `dispatch`: The reducer dispatch function to trigger state changes
 */
export const useATMContext = (): ATMContextType => {
    const context = useContext(ATMContext);
    if (!context) throw new Error("useATMContext must be used within ATMProvider");
    return context;
};
