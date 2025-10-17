// import React, { useState } from 'react';
// import { useATM } from './hooks/useATM';
// import { PinEntry } from './components/PinEntry';
import './App.css';
// import type { Message } from './types';
// import { CardList } from './components/CardList';
// import { Controls } from './components/Controls';
// import { BalancePanel } from './components/BalancePanel';
// import { TransactionForm } from './components/TransactionForm';
// import { TransactionHistory } from './components/TransactionHistory';
import { AtmScreen } from './components/AtmScreen/AtmScreen';

function App() {
  // const { data, reset, updateBalance } = useATM();
  // const [unlocked, setUnlocked] = useState(false);
  // const [activeCard, setActiveCard] = useState<string | null>(null);
  // const [mode, setMode] = useState<'balance' | 'withdraw' | 'deposit'>('balance');
  // const [message, setMessage] = useState<Message | null>(null);

  // const handleUnlock = () => {
  //   setUnlocked(true);
  //   setActiveCard(data.cards[0].id);
  // };

  // const handleTransaction = (type: 'deposit' | 'withdraw', amount: number) => {
  //   try {
  //     updateBalance(type, amount);
  //     setMessage({ type: 'success', text: `${type === 'deposit' ? 'Deposited' : 'Withdrew'} ${amount.toLocaleString(undefined, { style: 'currency', currency: 'USD' })}` });
  //     setMode('balance');
  //   } catch (e: any) {
  //     setMessage({ type: 'error', text: e.message });
  //   }
  // };

  return (
    <div className="atm-wrapper-container">
      <div className="atm-centered-wrapper">
        <div className="atm-header">
          <div className="atm-header-image">
            <img src="src/assets/atm_sign.png" width="500" height="600" />
          </div>
        </div>
        {/* <div className="atm-body">
          <div className="side-buttons">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="side-btn" />
            ))}
          </div>
        </div> */}
        <div className="atm-body">
          <AtmScreen/>
        </div>
      </div>
      {/* <div>
        <PinEntry correctPin={data.pinHash} onUnlock={handleUnlock} onReset={reset} setMessage={setMessage} />
        <CardList cards={data.cards} activeCard={activeCard} unlocked={unlocked} />
        <Controls mode={mode} setMode={setMode} unlocked={unlocked} />
        {message && <div>{message.text}</div>}
        {mode === 'balance' && <BalancePanel balance={data.balance} />}
        {(mode === 'deposit' || mode === 'withdraw') && (
          <TransactionForm
            type={mode}
            onConfirm={(amt) => handleTransaction(mode, amt)}
            onCancel={() => setMode('balance')}
            setMessage={setMessage}
          />
        )}
        <TransactionHistory transactions={data.transactions} />
      </div> */}
    </div>
  )
}

export default App
