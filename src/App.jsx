import { useState } from "react";
import "./App.css";
import ContextMenu from "./components/ContextMenu";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import expenseData from "./expenseData";

function App() {
  const [expense, setExpense] = useState(expenseData);
  return (
    <main>
      <h1 className="text-4xl font-bold ">Track Your Expense</h1>
      <div className="flex justify-between">
        <ExpenseForm setExpense={setExpense} />
        <ExpenseTable expense={expense} />
      </div>
    </main>
  );
}

export default App;
