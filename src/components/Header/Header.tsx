import React from "react";
import "./Header.css";

export const Header: React.FC = () => (
    <div className="atm-header">
        <img src="../../src/assets/atm_sign.png" alt="ATM Header" className="atm-header-img" />
        <img src="../../src/assets/graffiti.png" alt="ATM Header graffiti" className="atm-header-graffiti" />
    </div>
)
