import React from "react";
import { useATMContext } from "../hooks/useATMContext";
interface MenuOption {
    id: string;
    label: string;
}

const allMenuOptions: MenuOption[] = [
    { id: "enterPin", label: "Enter PIN" },
    { id: "re-enterPin", label: "Re-Enter PIN" },
    { id: "withdrawCash", label: "Withdraw Cash" },
    { id: "depositCash", label: "Deposit Cash" },
    { id: "checkBalance", label: "Check Balance" },
    { id: "exit", label: "Exit" },
];

const MenuOptions: React.FC = () => {
    const { state, dispatch } = useATMContext();

    const handleOptionClick = (id: string) => {
        switch (id) {
            case "enterPin":
                dispatch({ type: "SELECT_PIN" });
                break;
            case "reenterPin":
                // dispatch({ type: "SELECT_PIN" });
                break;
            case "withdrawCash":
                dispatch({ type: "SELECT_TRANSACTION", payload: "withdraw" })
                break;
            case "depositCash":
                dispatch({ type: "SELECT_TRANSACTION", payload: "deposit" })
                break;
            case "checkBalance":
                dispatch({ type: "SHOW_BALANCE" });
                break;
            case "exit":
                alert("Exiting ATM...");
                break;
        }
    };

    // Visibility logic:
    // - Before PIN: show "Enter PIN" + "Exit"
    // - After PIN: show all options except "Enter PIN"
    const visibleOptions = allMenuOptions.filter(option => {
        if (!state.isAuthenticated) {
            return option.id === "enterPin" || option.id === "exit";
        }
        // After PIN is entered
        return option.id !== "enterPin";
    });

    // Arrange buttons in rows of 2
    const rows: MenuOption[][] = [];
    for (let i = 0; i < visibleOptions.length; i += 2) {
        rows.push(visibleOptions.slice(i, i + 2));
    }

    return (
        <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md max-w-md mx-auto mt-12">
            <h2 className="text-lg font-semibold text-gray-800 text-center mb-6">
                {state.isAuthenticated
                    ? "Hi Peter Parker! Please make a choice..."
                    : "Welcome to the ATM!"}
            </h2>
            <div className="flex flex-col gap-4 w-full">
                {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-between gap-4">
                        {row.map(option => (
                            <button
                                key={option.id}
                                onClick={() => handleOptionClick(option.id)}
                                className="flex-1 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                            >
                                {option.label}
                            </button>
                        ))}
                        {row.length === 1 && <div className="flex-1" />} {/* Empty space for alignment */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MenuOptions;
