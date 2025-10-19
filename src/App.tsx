import { useEffect } from 'react';
import './App.css';
import { AtmBody } from './components/AtmBody/AtmBody';
import { Header } from './components/Header/Header';
import { initializeDefaultUsers } from './utils/localStorage';

/**
 * App Component
 * -------------
 * Main entry point of the ATM application.
 * - Initializes default users in localStorage on first mount.
 * - Wraps the ATM UI (Header + Body).
 */
const App: React.FC = () => {

  useEffect(() => {
    initializeDefaultUsers();
  }, []); // Runs only once when App mounts

  return (
    <div className='atm-wrapper-container'>
      <div className="app-container">
        {/* Header displays logo, user info, or card type */}
        <Header />
        {/* Main ATM UI container for PIN, Menu, and Transactions */}
        <AtmBody />
      </div >
    </div>
  )
}

export default App
