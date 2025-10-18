import type { ATMState, ATMAction } from "../types/atm";
import { getStoredData, setStoredData } from "../utils/localStorage";

const { pin, balance } = getStoredData();

export const INITIAL_STATE: ATMState = {
    isAuthenticated: false,
    view: "menu",
    pinInput: "",
    enteredPin: pin,
    balance,
    transactionType: null,
    amount: 0,
    error: null,
    cardType: null,
};

export function atmReducer(state: ATMState, action: ATMAction): ATMState {
    switch (action.type) {
        case "SET_PIN_INPUT":
            return { ...state, pinInput: action.payload };

        case "SUBMIT_PIN":
            if (state.pinInput === state.enteredPin) {
                return { ...state, view: "menu", isAuthenticated: true, error: null, pinInput: "",  cardType: action.cardType };
            }
            return { ...state, error: "Incorrect PIN. Try again.", pinInput: "" };

        case "SHOW_MENU":
            return { ...state, view: "menu", transactionType: null, amount: 0, error: null };

        case "SELECT_PIN":
            return { ...state, view: "pin" };

        case "SHOW_BALANCE":
            return { ...state, view: "balance" };

        case "SELECT_TRANSACTION":
            return { ...state, view: action.payload, transactionType: action.payload, amount: 0 };

        case "SET_AMOUNT":
            return { ...state, amount: action.payload };

        case "DEPOSIT": {
            const newBalance = state.balance + state.amount;
            setStoredData({ pin: state.enteredPin, balance: newBalance });
            return { ...state, balance: newBalance, view: "success", transactionType: "deposit" };
        }

        case "WITHDRAW": {
            if (state.amount > state.balance) {
                return { ...state, error: "Insufficient funds." };
            }
            const newBalance = state.balance - state.amount;
            setStoredData({ pin: state.enteredPin, balance: newBalance });
            return { ...state, balance: newBalance, view: "success", transactionType: "withdraw" };
        }

        case "RESET":
            return INITIAL_STATE;

        case "SET_ERROR":
            return { ...state, error: action.payload };

        default:
            return state;
    }
}
