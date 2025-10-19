import React, { useEffect, useRef } from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./DepositScreen.css";

export const DepositScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    const depositRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Automatically focus on the amount placeholder when component mounts
        depositRef.current?.focus();
    }, []);

    return (
        <div
            className="amount-section"
            aria-labelledby="deposit-heading"
            aria-describedby="deposit-instructions">
            <p className="menu-text">Enter the amount you wish to deposit, then press Confirm.</p>
            <input
                ref={depositRef}
                id="deposit-amount"
                type="number"
                className="amt-input"
                placeholder="Enter amount"
                value={state.amount || ""}
                aria-required="true"
                aria-invalid={!!state.error}
                aria-describedby={state.error ? "deposit-error" : undefined}
                onChange={(e) => dispatch({ type: "SET_AMOUNT", payload: Number(e.target.value) })}
            />
            {state.error && (
                <p id="pin-error-message" role="alert" aria-live="assertive" className="pin-error">
                    {state.error}
                </p>
            )}
            <div className="deposit-btn-wrapper">
                <button className="deposit-btn" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                    <span className="button-label line-left">Cancel</span>
                </button>
                <button className="deposit-btn" onClick={() => dispatch({ type: "DEPOSIT" })}>
                    <span className="button-label">Confirm</span>
                </button>

            </div>
        </div>
    );
};
