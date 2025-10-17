import React from 'react';

interface Props {
    balance: number;
    onBack: () => void;
}


export const BalancePanel: React.FC<Props> = ({ balance, onBack }) => (
    <div className="p-6 border rounded">
        <div className="text-sm text-slate-500">Available balance</div>
        <div className="text-3xl font-semibold mt-2">{balance.toLocaleString(undefined, { style: 'currency', currency: 'USD' })}</div>
        <button onClick={onBack} className="action-buttons">Back</button>
    </div>
);