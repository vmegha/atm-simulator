import type { ATMState, ATMAction } from "../types/atm";
import { getStoredData, setStoredData } from "../utils/localStorage";

/**
 * The initial ATM application state.
 * Represents the default UI and authentication values when the app starts.
 */
export const INITIAL_STATE: ATMState = {
    isAuthenticated: false,
    view: "menu",
    pinInput: "",
    enteredPin: "",
    balance: 0,
    transactionType: null,
    amount: 0,
    error: null,
};

/**
 * ATM Reducer
 * ------------
 * This reducer handles all ATM-related state transitions based on dispatched actions.
 * It follows the reducer pattern used by React's `useReducer` or Context API for predictable state updates.
 *
 * Each case returns a new immutable state object instead of mutating the existing one.
 */
export function atmReducer(state: ATMState, action: ATMAction): ATMState {
    switch (action.type) {
        /** Updates the PIN input as the user types */
        case "SET_PIN_INPUT":
            return { ...state, pinInput: action.payload };

        /**
         * Handles PIN submission and authentication.
         * - Fetches all users from local storage
         * - Validates entered PIN against stored user data
         * - On success, loads the user's account details into state
        */
        case "SUBMIT_PIN": {
            const allUsers = getStoredData();
            const userId = action.userId; // card number
            const user = allUsers[userId];
            if (user && state.pinInput === user.pin) {
                return {
                    ...state,
                    view: "menu",
                    isAuthenticated: true,
                    error: null,
                    pinInput: "",
                    cardType: user.cardType,
                    balance: user.balance,
                    currentUserId: userId,
                    enteredPin: user.pin,
                    userName: user.userName,
                };
            }
            // If details are incorrect, clear PIN input and show error
            return { ...state, error: "Incorrect details. Please try again.", pinInput: "" };
        }

        /** Returns to the main menu, resetting temporary transaction states */
        case "SHOW_MENU":
            return { ...state, view: "menu", transactionType: null, amount: 0, error: null };

        /** Navigates to PIN entry screen */
        case "SELECT_PIN":
            return { ...state, view: "pin" };

        /** Navigates to balance display screen */
        case "SHOW_BALANCE":
            return { ...state, view: "balance" };

        /** Switches to a selected transaction view (deposit, withdraw, etc.) */
        case "SELECT_TRANSACTION":
            return { ...state, view: action.payload, transactionType: action.payload, amount: 0 };

        /** Sets the transaction amount input by the user */
        case "SET_AMOUNT":
            return { ...state, amount: action.payload };

        /**
         * Handles deposit transactions:
         * - Validates that the amount is positive
         * - Updates balance locally and persists it to localStorage
         */
        case "DEPOSIT": {
            if (!state.amount || state.amount <= 0) {
                return { ...state, error: "Please enter a valid amount to deposit.", pinInput: "" };
            }
            const newBalance = state.balance + state.amount;

            // Persist updated user data
            if (state.currentUserId) {
                setStoredData(state.currentUserId, {
                    userName: state.userName!,
                    pin: state.enteredPin,
                    balance: newBalance,
                    cardType: state.cardType!
                });
            }
            return { ...state, balance: newBalance, view: "success", transactionType: "deposit" };
        }

        /**
        * Handles withdrawal transactions:
        * - Ensures sufficient funds are available
        * - Deducts amount and persists updated balance
        */
        case "WITHDRAW": {
            if (state.amount > state.balance) {
                return { ...state, error: "Insufficient funds." };
            }
            const newBalance = state.balance - state.amount;

            // Persist updated user data
            if (state.currentUserId) {
                setStoredData(state.currentUserId, {
                    userName: state.userName!,
                    pin: state.enteredPin,
                    balance: newBalance,
                    cardType: state.cardType!,
                });
            }
            return { ...state, balance: newBalance, view: "success", transactionType: "withdraw" };
        }

        /** Resets the entire app state to the initial configuration */
        case "RESET":
            return INITIAL_STATE;

        /** Displays a provided error message in the UI */
        case "SET_ERROR":
            return { ...state, error: action.payload };

        /** Default case — returns unchanged state */
        default:
            return state;
    }
}
