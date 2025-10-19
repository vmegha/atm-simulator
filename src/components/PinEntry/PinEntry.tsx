import React, { useEffect, useRef, useState } from "react";
import { useATMContext } from "../../hooks/useATMContext";
import "./PinEntry.css";

export const PinEntry: React.FC = () => {
    const { state, dispatch } = useATMContext();
    const [cardNumber, setCardNumber] = useState("");
    const [pinInput, setPinInput] = useState("");

    const cardRef = useRef<HTMLInputElement>(null);
    const pinRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Automatically focus on the card number when component mounts
        cardRef.current?.focus();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!cardNumber.trim()) {
            dispatch({ type: "SET_ERROR", payload: "Please enter your card number." });
            cardRef.current?.focus();
            return;
        }

        dispatch({ type: "SET_PIN_INPUT", payload: pinInput });
        dispatch({ type: "SUBMIT_PIN", userId: cardNumber });
    };

    return (
        <div className="pin-section">
            <h2 id="atm-login-title" className="menu-text">
                ATM Login
            </h2>
            <div className="pin-details">
                <p className="menu-text">Enter your card number</p>
                <input
                    ref={cardRef}
                    id="cardNumber"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9\s-]*"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="cardNumberInput"
                    placeholder="e.g. 1111-2222-3333-4444"
                    aria-required="true"
                    aria-invalid={!!state.error && !cardNumber}
                />
            </div>
            <div className="pin-details">
                <p className="menu-text">Enter your 4 digit PIN:</p>
                <input
                    ref={pinRef}
                    id="pin"
                    type="password"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="atm-input"
                    placeholder="Enter 4-digit PIN"
                    aria-required="true"
                    aria-describedby={state.error ? "pin-error-message" : undefined}
                />
            </div>
            {state.error && (
                <p id="pin-error-message" role="alert" aria-live="assertive" className="pin-error">
                    {state.error}
                </p>
            )}
            <div className="pin-btn-wrapper" role="group" aria-label="Login actions">
                <button
                    type="button"
                    className="pin-btn"
                    onClick={() => dispatch({ type: "SHOW_MENU" })}
                    aria-label="Cancel login and return to menu"
                >
                    <span className="button-label line-left">Cancel</span>
                </button>
                <button
                    className="pin-btn"
                    onClick={handleSubmit}
                    type="submit"
                    aria-label="Submit PIN to log in"
                >
                    <span className="button-label">Submit</span>
                </button>
            </div>
        </div>
    );
};