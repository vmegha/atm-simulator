import React from "react";
import { useATMContext } from "../hooks/useATMContext";

export const SuccessScreen: React.FC = () => {
    const { state, dispatch } = useATMContext();

    return (
        <div className="atm-screen">
            <h2 className="screen-title">
                {state.transactionType === "deposit"
                    ? "Deposit Successful!"
                    : "Withdrawal Successful!"}
            </h2>
            <p className="text-lg mt-4 text-green-500">
                New Balance: ${state.balance.toFixed(2)}
            </p>
            <button className="atm-btn mt-6" onClick={() => dispatch({ type: "SHOW_MENU" })}>
                Back to Menu
            </button>
        </div>
    );
};
