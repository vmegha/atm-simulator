import React, { useState } from 'react';
import type { Message } from '../types';


interface Props {
    type: 'deposit' | 'withdraw';
    onConfirm: (amount: number) => void;
    onCancel: () => void;
}

export const TransactionForm: React.FC<Props> = ({ type, onConfirm, onCancel }) => {
    const [amount, setAmount] = useState('');
    const [message, setMessage] = useState<Message | null>(null);

    const handleConfirm = () => {
        const amt = parseFloat(amount);
        if (isNaN(amt) || amt <= 0) {
            setMessage({ type: 'error', text: 'Enter a positive amount.' });
            return;
        }
        handleTransaction(amt);
    };

    const handleTransaction = (amount: number) => {
        try {
            setMessage({ type: 'success', text: `${type === 'deposit' ? 'Deposited' : 'Withdrew'} ${amount.toLocaleString(undefined, { style: 'currency', currency: 'USD' })}` });
            onConfirm(amount);
        } catch (e: any) {
            setMessage({ type: 'error', text: e.message });
        } finally {
            setAmount('');
        }
    };


    return (
        <div className="p-4 border rounded">
            <div className="mb-2 text-sm">Amount</div>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="w-full border px-3 py-2 rounded mb-3" />
            <div className="flex gap-3">
                <button onClick={handleConfirm} className="action-buttons">Confirm</button>
                <button onClick={onCancel} className="action-buttons">Cancel</button>
            </div>
            {message && <div>{message.text}</div>}
        </div>
    );
};