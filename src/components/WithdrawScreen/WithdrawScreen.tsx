import React from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./WithdrawScreen.css";

export const WithdrawScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    return (
        <div className="amount-section">
            <h2 className="menu-text">Withdraw Funds</h2>
            <input
                id="withdraw-amount"
                type="number"
                className="amt-input"
                placeholder="Enter amount"
                value={state.amount || ""}
                onChange={(e) => dispatch({ type: "SET_AMOUNT", payload: Number(e.target.value) })}
            />
            {state.error && <p className="text-red-500">{state.error}</p>}
            <div className="withdraw-btn-wrapper">
                <button className="withdraw-btn" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                    Cancel
                </button>
                <button className="withdraw-btn" onClick={() => dispatch({ type: "WITHDRAW" })}>
                    Confirm
                </button>
            </div>
        </div>
    );
};
