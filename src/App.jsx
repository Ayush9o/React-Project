import { useState } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const addTransaction = () => {
    if (name === "" || amount <= 0) {
      alert("Enter valid details");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      name,
      amount: Number(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);

    setName("");
    setAmount("");
    setType("income");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((item) => item.id !== id)
    );
  };

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  return (
    <div className="container">
      <h1>Transactions</h1>

      <input
        type="text"
        placeholder="Transaction Name"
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
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button onClick={addTransaction}>
        Add Transaction
      </button>

      <div className="summary">
        <h2>Balance: ₹{balance}</h2>
        <h3>Income: ₹{income}</h3>
        <h3>Expense: ₹{expense}</h3>
      </div>

      {balance < 0 && (
        <p className="warning">
           Balance is Negative!
        </p>
      )}

      <h2>Transactions</h2>

      {transactions.map((item) => (
        <div
          key={item.id}
          className={
            item.type === "income"
              ? "income"
              : "expense"
          }
        >
          <span>
            {item.name} - ₹{item.amount}
          </span>

          <button
            onClick={() =>
              deleteTransaction(item.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;