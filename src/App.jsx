import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";


function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <div className="dashboard-container">
      <h1>Student Expense Tracker</h1>
      {!loggedIn ? (
        <Login onLogin={() => setLoggedIn(true)} />
      ) : (
         <div>
          <button onClick={() => setLoggedIn(false)} className="logout-btn">
  Logout
</button>
        <Dashboard />
        </div>
      )}
    </div>
  );
}

export default App;
