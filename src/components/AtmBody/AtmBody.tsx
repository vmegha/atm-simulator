import React from "react";
import "./AtmBody.css";
import MenuScreen from "../MenuScreen/MenuScreen";
import { useATMContext } from "../../hooks/useATMContext";
import { PinEntry } from "../PinEntry/PinEntry";
import { BalanceScreen } from "../BalanceScreen/BalanceScreen";
import { DepositScreen } from "../DepositScreen/DepositScreen";
import { WithdrawScreen } from "../WithdrawScreen/WithdrawScreen";
import { SuccessScreen } from "../SuccessScreen/SuccessScreen";
import {cardTypeSpriteLogoMap} from '../../utils/util';

export const AtmBody: React.FC = () => {
    const { state } = useATMContext();
    let loggedInLogoPosition = -1;
    if(state.cardType) {
        loggedInLogoPosition = cardTypeSpriteLogoMap[state.cardType];
    }
    return (
        <div className="atm-body">
            <div className="atm-card-icon-container">
                {[...Array(6)].map((_, i) => (
                            <div 
                                key={i} 
                                className={`atm-card-icon ${loggedInLogoPosition == i ? 'active' : ''}`}
                                style={{
                                    '--i': i, // TS may require a type assertion
                                } as React.CSSProperties}></div>
                        ))}
            </div>
            <div className="atm-screen-container">
                <div className="atm-screen-buttons">
                    <div className="side-buttons">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="side-btn-wrapper">
                                <div className="side-btn">
                                </div>
                                <span className="side-btn-line-wrapper">
                                    <span className="side-btn-line"></span>
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="atm-screen">
                        {state.view === "menu" && <MenuScreen />}
                        {state.view === "pin" && <PinEntry />}
                        {state.view === "balance" && <BalanceScreen />}
                        {state.view === "deposit" && <DepositScreen />}
                        {state.view === "withdraw" && <WithdrawScreen />}
                        {state.view === "success" && <SuccessScreen />}
                    </div>

                    <div className="side-buttons">
                        {[...Array(4)].map((_, i) => (
                            <div key={i}  className="side-btn-wrapper">
                                <span className="side-btn-line-wrapper">
                                    <span className="side-btn-line"></span>
                                </span>
                                <div className="side-btn">
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="graffiti-container">
                    <img src="../../src/assets/sticker_graf.png" alt="sticker graffiti" className="graffiti-sticker"/>
                    <img src="../../src/assets/systems.png" alt="sticker systems"/>
                </div>

            </div>
        </div>
    );
};
