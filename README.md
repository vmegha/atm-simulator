# 💳 ATM Simulator (React + TypeScript + Vite + Tailwind)

A clean, multi-user **ATM simulation app** built with **React**, **TypeScript**, **Tailwind** and **Local Storage**.  
It demonstrates strong **state management**, **type safety**, and **scalable frontend architecture**.

---

## 🚀 Features

- 🔐 **PIN Authentication** – User login by card number & PIN  
- 👥 **Multi-User Support** – Each user has unique balance & card type  
- 💾 **Persistent Data** – Saved to browser Local Storage  
- 💸 **Transactions** – Deposit & Withdraw with balance updates  
- 🎨 **TailwindCSS Styling** – Clean, responsive, and minimal UI  
- ⚙️ **Context + Reducer Pattern** – Centralized and predictable state management 

---

## 🧠 Tech Stack

- React 19  
- TypeScript 5  
- TailwindCSS (for styling)  
- Vite (bundler)  
- LocalStorage API  

---

## 📂 Project Structure

````markdown
src/
├── components/
│   ├── PinEntry/
│   │   ├── PinEntry.tsx       # PIN entry screen (card + PIN authentication UI)
│   │   └── PinEntry.css       # Styles for PinEntry component
│   ├── BalanceScreen/
│   │   ├── BalanceScreen.tsx  # Displays current account balance
│   │   └── BalanceScreen.css  # Styles for BalanceScreen component
│   ├── DepositScreen/
│   │   ├── DepositScreen.tsx  # Deposit funds UI
│   │   └── DepositScreen.css  # Styles for DepositScreen component
│   ├── WithdrawScreen/
│   │   ├── WithdrawScreen.tsx # Withdraw funds UI
│   │   └── WithdrawScreen.css # Styles for WithdrawScreen component
│   ├── Header/
│   │   ├── Header.tsx         # App header (logo, card type, user name)
│   │   └── Header.css         # Styles for Header component
│   ├── MenuScreen/
│   │   ├── MenuScreen.tsx     # Main ATM menu (Deposit, Withdraw, Balance, Exit)
│   │   └── MenuScreen.css     # Styles for MenuScreen component
│   ├── SuccessScreen/
│   │   ├── SuccessScreen.tsx  # Transaction success screen
│   │   └── SuccessScreen.css  # Styles for SuccessScreen component
│   └── AtmBody/
│       ├── AtmBody.tsx        # Main container combining all screens
│       └── AtmBody.css        # Styles for AtmBody container
├── context/
│   └── AtmContext.tsx         # React Context for global ATM state management
├── hooks/
│   └── useAtmContext.tsx      # Custom hook to consume ATM context safely
├── reducers/
│   └── atmReducer.ts          # Core reducer handling authentication & transactions
├── types/
│   └── atm.ts                 # TypeScript types: ATMState, ATMAction, UserData, CardType
├── utils/
│   ├── localStorage.ts        # Local storage helpers (get/set user data)
│   └── util.ts                # General helper functions (optional)
└── App.tsx                     # Main application entry point
````

### ✅ Notes
- **Component folders** contain both `.tsx` and `.css` for organization.  
- **Context + hooks** manage global state for authentication, transactions, and balances.  
- **Reducers** handle all ATM logic (login, deposit, withdrawal).  
- **Utils** handle local storage persistence and helper functions.  
- **App.tsx** integrates all components inside the `ATMProvider`. 

---

## 🏗️ How It Works

1. Default users are preloaded into Local Storage:
   ```json
   {
     "1111-2222-3333-4444": { "userName": "Alice", "pin": "1234", "balance": 500, "cardType": "VISA" },
     "5555-6666-7777-8888": { "userName": "Bob", "pin": "4321", "balance": 1000, "cardType": "MASTERCARD" }
   }
2. User enters card number + PIN → Reducer verifies credentials
3. Successful login shows account info, card type, and balance
4. Deposit/Withdraw actions update balance in Local Storage
5. Success/Error feedback displayed → Return to Menu or Logout

---

## 🧩 Example Users

| Card Number         | PIN  | BALANCE  |  USER NAME     | CARD TYPE  |
| ------------------- | ---- | ---------|  ------------- | ---------- |
| 1111-2222-3333-4444 | 1234 | 1000     |  Peter Parker  | VISA       |
| 5555-6666-7777-8888 | 4321 | 500      |  Megha Bindal  | MASTERCARD |

---

## ⚙️ Setup
1. git clone https://github.com/vmegha/atm-simulator.git
2. cd atm-simulator
3. npm install
4. npm run dev
- Run at 👉 http://localhost:5173/

---

## 🧱 Architecture Summary

| Layer             | Role                                   |
| ----------------- | -------------------------------------- |
| **Reducer**       | Handles authentication & transactions  |
| **Storage**       | Persists users & balances              |
| **UI Components** | Card/PIN input & transaction interface |

---

## 🔮 Future Enhancements

- 🧾 Transaction History – Record and display all past deposits/withdrawals
- 🌐 Backend Integration – Replace Local Storage with REST or GraphQL API
- 🧠 Unit Testing – Add Jest tests for reducer, context, and storage utilities
- 🌍 Internationalization (i18n) – Multi-language UI support
- 💡 UI Enhancements – Add animations and accessibility improvements
- 🪙 Multi-Currency Support – Handle different currencies and conversion rates

---

## 👩‍💻 Author
Senior Software Engineer @ Microsoft
📍 Zug, Switzerland
Focused on reliability, clarity, and scalable frontend systems.
