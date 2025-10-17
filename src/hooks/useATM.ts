import { useEffect, useState } from 'react';
import type { ATMData, Transaction } from '../types';

const STORAGE_KEY = 'atm_demo_data_v2';

const DEFAULT_DATA: ATMData = {
    pinHash: '1234',
    balance: 1234.56,
    loggedIn: false,
    transactions: [],
    cards: [
        { id: 'visa', label: 'Visa', number: '**** **** **** 4242' },
        { id: 'mc', label: 'MasterCard', number: '**** **** **** 5555' },
        { id: 'amex', label: 'Amex', number: '**** ****** *0005' },
    ],
};

export function useATM() {
    const [data, setData] = useState<ATMData>(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) return JSON.parse(stored);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
        return DEFAULT_DATA;
    });

    const writeData = (newData: ATMData) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
        setData(newData);
    };

    const updateLoggedIn = () => {
        const newData = { ...data };
        newData.loggedIn = true;
        writeData(newData)
    }

    const isUserLoggedIn = () => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const data = JSON.parse(stored)
            return data.loggedIn;
        }
        return false;
    }

    const reset = () => {
        localStorage.removeItem(STORAGE_KEY);
        writeData(DEFAULT_DATA);
    };


    const updateBalance = (type: 'deposit' | 'withdraw', amount: number) => {
        const newData = { ...data };
        const txn: Transaction = { id: Date.now(), type, amount, date: new Date().toISOString() };

        if (type === 'withdraw' && amount > newData.balance) throw new Error('Insufficient funds');

        newData.balance += type === 'deposit' ? amount : -amount;
        newData.transactions.unshift(txn);
        writeData(newData);
    };


    return { data, writeData, reset, updateBalance, updateLoggedIn, isUserLoggedIn };
}