import React from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./DepositScreen.css";

export const DepositScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    return (
        <div className="amount-section">
            <p className="menu-text">Deposit Funds</p>
            <input
                id="deposit-amount"
                type="number"
                className="amt-input"
                placeholder="Enter amount"
                value={state.amount || ""}
                onChange={(e) => dispatch({ type: "SET_AMOUNT", payload: Number(e.target.value) })}
            />
            <div className="deposit-btn-wrapper">
                <button className="deposit-btn" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                    Cancel
                </button>
                <button className="deposit-btn" onClick={() => dispatch({ type: "DEPOSIT" })}>
                    Confirm
                </button>
                
            </div>
        </div>
    );
};
