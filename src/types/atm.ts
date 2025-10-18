export type User = {
  username: string;
  pin: string;
  cardType: "VISA" | "MASTERCARD" | "MAESTRO" | "STAR" | "PLUS" | "STRIPE";
  balance: number;
};

export interface ATMState {
    isAuthenticated: boolean;
    view: "menu" | "pin" | "balance" | "deposit" | "withdraw" | "success";
    pinInput: string;
    enteredPin: string;
    balance: number;
    amount: number;
    transactionType: "deposit" | "withdraw" | null;
    error: string | null;
    cardType: string | null;
}

export type ATMAction =
    | { type: "SELECT_PIN" }
    | { type: "SET_PIN_INPUT"; payload: string }
    | { type: "SUBMIT_PIN"; cardType: string }
    | { type: "SHOW_MENU" }
    | { type: "SHOW_BALANCE" }
    | { type: "SELECT_TRANSACTION"; payload: "deposit" | "withdraw" }
    | { type: "SET_AMOUNT"; payload: number }
    | { type: "DEPOSIT" }
    | { type: "WITHDRAW" }
    | { type: "RESET" }
    | { type: "SET_ERROR"; payload: string | null };

export interface ATMContextType {
    state: ATMState;
    dispatch: React.Dispatch<ATMAction>;
}