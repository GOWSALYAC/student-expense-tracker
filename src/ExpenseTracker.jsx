import { useState } from "react";
export default function Expense({ logout }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!name || !amount || !category || !date) return;
    if (editId) {
      setExpenses(
        expenses.map((exp) =>
          exp.id === editId
            ? { ...exp, name, amount: Number(amount), category }
            : exp
        )
      );
      setEditId(null);
    } else {
      const newExpense = {
        id: Date.now(),
        name,
        amount: Number(amount),
        category,
        date,
      };
      setExpenses([...expenses, newExpense]);
    }
    setName("");
    setAmount("");
    setCategory("");
    setDate("");
  };
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };
  const editExpense = (exp) => {
    setName(exp.name);
    setAmount(exp.amount);
    setCategory(exp.category);
    setDate(exp.date);
    setEditId(exp.id);
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter((exp) => {
      const d = new Date(exp.date);
      return (
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="page">
      <div className="card">
        <button className="logout" onClick={logout}>
          Logout
        </button>
        <h2>Expense Tracker</h2>
        <input
          type="text"
          placeholder="Expense name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={handleAdd}>
          {editId ? "Update Expense" : "Add Expense"}
        </button>
        <h3>Total: ₹{total}</h3>
        <h4>This Month: ₹{monthlyTotal}</h4>
        <ul>
          {expenses.map((exp) => (
            <li key={exp.id}>
              <div>
                {exp.name} - ₹{exp.amount} ({exp.category})
              </div>
              <div>
                <button onClick={() => editExpense(exp)}>Edit</button>
                <button onClick={() => deleteExpense(exp.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}