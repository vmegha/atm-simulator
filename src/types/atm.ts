/**
 * Allowed card types for users.
 * Using a string literal union ensures type safety across the app.
 */
export type CardType = "VISA" | "MASTERCARD" | "MAESTRO" | "STAR" | "PLUS" | "PULSE";

/**
 * Represents the data stored for a single user.
 * - userName: The display name of the user
 * - pin: The 4-digit PIN for authentication
 * - cardType: Type of card (must be one of CardType)
 * - balance: Current account balance
 */
export type UserData = {
    userName: string;
    pin: string;
    cardType: CardType;
    balance: number;
};

/**
 * Represents the full ATM application state.
 * This is the state shape used in the reducer and context.
 */
export interface ATMState {
    /** Whether the current user is authenticated */
    isAuthenticated: boolean;

    /** The current view/screen being displayed */
    view: "menu" | "pin" | "balance" | "deposit" | "withdraw" | "success";

    /** Current PIN input typed by the user */
    pinInput: string;

    /** Entered PIN for the current authenticated user */
    enteredPin: string;

    /** Current account balance */
    balance: number;

    /** Amount being deposited or withdrawn */
    amount: number;

    /** Type of transaction in progress */
    transactionType: "deposit" | "withdraw" | null;

    /** Any error message to display */
    error: string | null;

    /** The ID of the currently authenticated user (card number) */
    currentUserId?: string;

    /** User’s display name */
    userName?: string;

    /** User’s card type */
    cardType?: CardType;
}

/**
 * All possible actions that can be dispatched to the ATM reducer.
 */
export type ATMAction =
    | { type: "SELECT_PIN" } // Navigate to PIN entry screen
    | { type: "SET_PIN_INPUT"; payload: string } // Update PIN input as user types
    | { type: "SUBMIT_PIN"; userId: string } // Attempt login with card number and PIN
    | { type: "SHOW_MENU" } // Navigate to main menu
    | { type: "SHOW_BALANCE" } // Navigate to balance display
    | { type: "SELECT_TRANSACTION"; payload: "deposit" | "withdraw" } // Start a transaction
    | { type: "SET_AMOUNT"; payload: number } // Set the transaction amount
    | { type: "DEPOSIT" } // Perform deposit
    | { type: "WITHDRAW" } // Perform withdrawal
    | { type: "RESET" } // Reset the app to initial state
    | { type: "SET_ERROR"; payload: string | null }; // Set an error message

/**
 * The ATM context type used with React Context API.
 * Provides state and dispatch function for the app.
 */
export interface ATMContextType {
    state: ATMState;
    dispatch: React.Dispatch<ATMAction>;
}
