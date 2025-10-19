import React from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./BalanceScreen.css";

export const BalanceScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    return (
        <div className="balance-section">
            <p className="menu-text">Your Balance:</p>
            <p className="menu-text">CHF {state.balance.toFixed(2)}</p>
            <button className="balance-link" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                <span className="button-label">Back to Menu</span>
            </button>
        </div>
    );
};