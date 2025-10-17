import React from 'react';

interface Props {
    mode: string;
    setMode: (mode: string) => void;
    unlocked: boolean;
}


export const Controls: React.FC<Props> = ({ mode, setMode, unlocked }) => (
    <div className="flex gap-3 items-center mb-4">
        <button onClick={() => setMode('balance')} className={`px-4 py-2 rounded ${mode === 'balance' ? 'bg-slate-700 text-white' : 'border'}`}>Balance</button>
        <button onClick={() => setMode('withdraw')} disabled={!unlocked} className={`px-4 py-2 rounded ${mode === 'withdraw' ? 'bg-slate-700 text-white' : 'border'} ${!unlocked ? 'opacity-60' : ''}`}>Withdraw</button>
        <button onClick={() => setMode('deposit')} disabled={!unlocked} className={`px-4 py-2 rounded ${mode === 'deposit' ? 'bg-slate-700 text-white' : 'border'} ${!unlocked ? 'opacity-60' : ''}`}>Deposit</button>
    </div>
);