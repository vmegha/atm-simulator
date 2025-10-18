import React from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./MenuScreen.css";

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

const MenuScreen: React.FC = () => {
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
    // - Before PIN: show "Enter PIN"
    // - After PIN: show all options except "Enter PIN"
    const visibleOptions = allMenuOptions.filter(option => {
        if (!state.isAuthenticated) {
            return option.id === "enterPin";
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
        <div className="menu-screen">
            <p className="menu-text">
                {state.isAuthenticated
                    ? "Hi Peter Parker!"
                    : "Welcome to the ATM!"}
                <br />
                {state.isAuthenticated ? "Please make a choice..." : ''}
            </p>
            <div className="menu-options">
                {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="menu-row">
                        {row.map(option => (
                            <button
                                key={option.id}
                                className="menu-button"
                                onClick={() => handleOptionClick(option.id)}>
                                {option.label}
                            </button>
                        ))}
                        {/* {row.length === 1 && <div className="flex-1" />} Empty space for alignment */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MenuScreen;
