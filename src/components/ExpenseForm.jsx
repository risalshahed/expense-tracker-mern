import axios from "axios";
import { useState } from "react";

export default function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const url = 'http://localhost:4000/expenses';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post(url, {
      title, amount
    });
    onAdd(res.data);
    setTitle('');
    setAmount('');
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Expense Title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />
        </div>
        <div style={{margin: '12px 0'}}>
          <input
            type="number"
            placeholder="Expense Amount"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <button type="submit">
          Add Expense
        </button>
      </form>
    </div>
  )
}
