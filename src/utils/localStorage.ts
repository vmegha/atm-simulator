import type { UserData } from "../types/atm";

/** Key used in localStorage to store all ATM user data */
const STORAGE_KEY = "atmUsers";

/**
 * Retrieves all user data stored in localStorage.
 * 
 * Returns:
 * - A Record mapping userId (card number) to UserData
 * - Returns an empty object if no data exists
 */
export const getStoredData = (): Record<string, UserData> => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
};

/**
 * Stores or updates a specific user's data in localStorage.
 * 
 * Parameters:
 * - userId: The unique card number identifying the user
 * - userData: The UserData object containing name, pin, balance, and cardType
 * 
 * This function merges the new data with existing stored users.
 */
export const setStoredData = (userId: string, userData: UserData) => {
    const allData = getStoredData();
    allData[userId] = userData;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
};

/**
 * Initializes default users in localStorage if none exist.
 * 
 * This is called on app startup to ensure there is always at least
 * a few users available for testing or demonstration purposes.
 * 
 * Default users include:
 * - Peter Parker (VISA, PIN: 1234, Balance: $500, cardType: "VISA")
 * - Megha Bindal (MASTERCARD, PIN: 4321, Balance: $1000, cardType: "MASTERCARD")
 */
export function initializeDefaultUsers() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        const defaultUsers: Record<string, UserData> = {
            "1111-2222-3333-4444": { userName: "Peter Parker", pin: "1234", balance: 500, cardType: "VISA" },
            "5555-6666-7777-8888": { userName: "Megha Bindal", pin: "4321", balance: 1000, cardType: "MASTERCARD" },
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
    }
}