import { useState } from "react";
import Login from "./Login";
import Expense from "./ExpenseTracker";
import "./App.css";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
      {isLoggedIn ? (
        <Expense logout={() => setIsLoggedIn(false)} />
      ) : (
        <Login login={() => setIsLoggedIn(true)} />
      )}
    </>
  );
}

export default App;