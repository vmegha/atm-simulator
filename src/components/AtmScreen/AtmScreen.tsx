import React, { useState } from 'react';
import { PinEntry } from '../PinEntry';
import { useATM } from '../../hooks/useATM';
import { BalancePanel } from '../BalancePanel';
import { TransactionForm } from '../TransactionForm';
import { AtmHeader } from './AtmHeader';

export const AtmScreen: React.FC = () => {
    const { data, reset, updateBalance } = useATM();
    const [activeView, setActiveView] = useState<'unlocked' | 'home' | 'pin' | 'repin' | 'balance' | 'withdraw' | 'deposit'>('unlocked'); // Default view is 'home'

    const handleUnlock = () => {
        // updateLoggedIn();
        setActiveView('home');
    };

    const handleTransaction = (type: 'deposit' | 'withdraw', amount: number) => {
        updateBalance(type, amount);
        setActiveView('balance');
    };

    const onBack = () => {
        setActiveView('home');
    }

    const renderContent = () => {
        switch (activeView) {
            case 'pin':
                return <PinEntry correctPin={data.pinHash} onUnlock={handleUnlock} onReset={reset} />;
            case 'balance':
                return <BalancePanel balance={data.balance} onBack={onBack} />;
            case 'withdraw':
            case 'deposit':
                return <TransactionForm
                    type={activeView}
                    onConfirm={(amt) => handleTransaction(activeView, amt)}
                    onCancel={() => setActiveView('balance')}
                />;
            default:
            // return (
            //     <div>
            //         <p className="screen-title">Welcome to the</p>
            //         <p className="screen-title">ATM</p>
            //     </div>);
        }
    };

    return (
        <div className="atm-screen">
            <header>{<AtmHeader />}</header>
            {activeView == 'unlocked' && <button className="action-buttons" onClick={() => setActiveView('pin')}>Enter Pin</button>}
            {activeView == 'home' && <button className="action-buttons" onClick={() => setActiveView('repin')}>Re-enter Pin</button>}
            {activeView == 'home' && <button className="action-buttons" onClick={() => setActiveView('balance')}>Balance</button>}
            {activeView == 'home' && <button className="action-buttons" onClick={() => setActiveView('withdraw')}>Withdraw</button>}
            {activeView == 'home' && <button className="action-buttons" onClick={() => setActiveView('deposit')}>Deposit</button>}
            <div className="content">
                {renderContent()}
            </div>
        </div>
    );
};