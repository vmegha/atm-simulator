import React from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./SuccessScreen.css";

export const SuccessScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    return (
        <div className="success-operation-section">
            <h2 className="menu-text">
                {state.transactionType === "deposit"
                    ? "Deposit Successful!"
                    : "Withdrawal Successful!"}
            </h2>
            <p aria-live="polite" className="updated-balance-text">
                New Balance: ${state.balance.toFixed(2)}
            </p>
            <button className="back-menu-btn" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                <span className="button-label">Back to Menu</span>
            </button>
        </div>
    );
};
