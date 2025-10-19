import React, { useEffect, useRef } from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./WithdrawScreen.css";

export const WithdrawScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    const withdrawRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Automatically focus on the amount placeholder when component mounts
        withdrawRef.current?.focus();
    }, []);


    return (
        <div className="amount-section">
            <h2 className="menu-text">Withdraw Funds</h2>
            <input
                ref={withdrawRef}
                id="withdraw-amount"
                type="number"
                className="amt-input"
                placeholder="Enter amount"
                value={state.amount || ""}
                onChange={(e) => dispatch({ type: "SET_AMOUNT", payload: Number(e.target.value) })}
            />
            {state.error && <p role="alert" className="withdraw-error">{state.error}</p>}
            <div className="withdraw-btn-wrapper">
                <button className="withdraw-btn" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                    <span className="button-label line-left">Cancel</span>
                </button>
                <button className="withdraw-btn" onClick={() => dispatch({ type: "WITHDRAW" })}>
                    <span className="button-label">Confirm</span>
                </button>
            </div>
        </div>
    );
};
