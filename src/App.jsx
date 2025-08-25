import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

function App() {
  // business logic
  const [expenses, setExpenses] = useState([]);

  const url = 'http://localhost:4000/expenses';

  // Anonymous

  // side effect
  // useEffect(callback_function, dependency_array)
  useEffect(() => {
    axios
      // 
      .get(url)
      .then(res => setExpenses(res.data));
  }, []);

  // arr.unshift(1)
  // arr = [1, 2, 3, 4].push(5)
  // spread operator
  // [1, 2, 3, 4] -> ...[2, 3, 4], 5 -> 2, 3, 4, 5

  const addExpense = addedExp => setExpenses([
    ...expenses,
    addedExp
  ]);
  
  // _id -> MongoDb
  const deleteExpense = async expId => {
    await axios.delete(`${url}/${expId}`);
    const newExp = expenses.filter(exp => exp._id !== expId);
    setExpenses(newExp);
  }

  return (
    <div className='app'>
      <h1>
        Expense Tracker
      </h1>
      <ExpenseForm onAdd={addExpense} />
      <ExpenseList
        onDelete={deleteExpense}
        expenses={expenses}
      />
    </div>
  )
}

export default App

