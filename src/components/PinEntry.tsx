import React, { useState } from 'react';
import type { Message } from '../types';


interface Props {
    correctPin: string;
    onUnlock: () => void;
    onReset: () => void;
}


export const PinEntry: React.FC<Props> = ({ correctPin, onUnlock, onReset }) => {
    const [pin, setPin] = useState('');
    const [message, setMessage] = useState<Message | null>(null);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === correctPin) {
            onUnlock();
            setMessage({ type: 'success', text: 'PIN accepted — card highlighted.' });
        } else {
            setMessage({ type: 'error', text: 'Incorrect PIN. Try 1234.' });
        }
        setPin('');
    };


    return (
        <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="flex gap-3 items-center mb-4 flex-row">
                <label className="text-sm w-20">Enter PIN</label>
                <input value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" className="border px-3 py-2 rounded w-40" />
            </div>
            <button type="submit" className="action-buttons">Unlock</button>
            {message && <div>{message.text}</div>}
            {/* <button type="button" onClick={onReset} className="px-3 py-2 rounded border text-xs">Reset Demo</button> */}
        </form>
    );
};