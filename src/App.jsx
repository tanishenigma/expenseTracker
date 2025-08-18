import { useState } from "react";
import ContextMenu from "./components/ContextMenu";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import expenseData from "./expenseData";

function App() {
  const [expense, setExpense] = useState(expenseData);
  const [totalAmount, setTotalAmount] = useState(0);
  console.log(totalAmount);
  return (
    <main className=" bg-zinc-950 text-white w-screen h-screen overflow-x-hidden overflow-y-auto  ">
      {/* <h1 className="text-4xl font-bold ">Track Your Expense</h1> */}
      <div className="flex justify-between h-fit m-20 items-center">
        <ExpenseForm setExpense={setExpense} setTotalAmount={setTotalAmount} />
        <ExpenseTable expense={expense} totalAmount={totalAmount} />
      </div>
    </main>
  );
}

export default App;
