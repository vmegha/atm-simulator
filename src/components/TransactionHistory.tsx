import React from 'react';
import type { Transaction } from '../types';

interface Props {
    transactions: Transaction[];
}

export const TransactionHistory: React.FC<Props> = ({ transactions }) => {
    const fmt = (n: number) => n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });


    return (
        <aside className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-medium mb-3">Transaction History</h3>
            <div className="text-xs text-slate-500 mb-3">Most recent first. Persisted to localStorage.</div>
            <div className="space-y-3 max-h-80 overflow-auto">
                {transactions.length === 0 && <div className="text-sm text-slate-500">No transactions yet.</div>}
                {transactions.map((t) => (
                    <div key={t.id} className="p-3 border rounded">
                        <div className="flex justify-between items-center">
                            <div className="text-sm font-medium">{t.type === 'withdraw' ? 'Withdrawal' : 'Deposit'}</div>
                            <div className="text-sm">{new Date(t.date).toLocaleString()}</div>
                        </div>
                        <div className="mt-1 font-mono">{fmt(t.amount)}</div>
                    </div>
                ))}
            </div>
        </aside>
    );
};