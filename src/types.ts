export interface Card {
    id: string;
    label: string;
    number: string;
}


export interface Transaction {
    id: number;
    type: 'deposit' | 'withdraw';
    amount: number;
    date: string;
}


export interface ATMData {
    pinHash: string;
    loggedIn:boolean;
    balance: number;
    transactions: Transaction[];
    cards: Card[];
}


export interface Message {
    type: 'success' | 'error' | 'info';
    text: string;
}