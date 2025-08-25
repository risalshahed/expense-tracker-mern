export default function ExpenseList({ expenses, onDelete }) {
  return (
    <ul>
      {
        expenses.map(exp => (
          <li key={exp._id}>
            {exp.title}: {exp.amount}
            <button
              onClick={() => onDelete(exp._id)}
              style={{background: 'red', color: 'white'}}
            >
              x
            </button>
          </li>
        ))
      }
    </ul>
  )
}
