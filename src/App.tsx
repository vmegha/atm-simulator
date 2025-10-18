// import React, { useState } from 'react';
// import { useATM } from './hooks/useATM';
// import { PinEntry } from './components/PinEntry';
import './App.css';
import { AtmBody } from './components/AtmBody/AtmBody';
// import type { Message } from './types';
// import { CardList } from './components/CardList';
// import { Controls } from './components/Controls';
// import { BalancePanel } from './components/BalancePanel';
// import { TransactionForm } from './components/TransactionForm';
// import { TransactionHistory } from './components/TransactionHistory';
import { Header } from './components/Header/Header';
// import MenuOptions from './components/MenuOptions';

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
  // const { state } = useATMContext();
  return (
    <div className='atm-wrapper-container'>
      <div className="app-container">
        <Header />
        <AtmBody />
        {/* <div className="atm-body">
          <div className="atm-container">
            {state.view === "menu" && <MenuOptions />}
            {state.view === "pin" && <PinEntry />}
            {state.view === "balance" && <BalanceScreen />}
            {state.view === "deposit" && <DepositScreen />}
            {state.view === "withdraw" && <WithdrawScreen />}
            {state.view === "success" && <SuccessScreen />}

          </div>
        </div> */}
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
      </div >
    </div>
  )
}

export default App
