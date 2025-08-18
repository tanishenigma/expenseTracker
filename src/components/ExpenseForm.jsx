import React, { useState } from "react";

const ExpenseForm = ({ setExpense, setTotalAmount }) => {
  const sum = () => {
    setTotalAmount((prevState) => prevState + Number(expenses.amount));
  };
  const [expenses, setExpenses] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    setExpense((prevExpense) => [
      ...prevExpense,
      { ...expenses, id: crypto.randomUUID() },
    ]);
    setExpenses({ title: "", category: "", amount: "" });
  };

  return (
    <>
      <div className="expense-tracker text-left h-80 bg-slate-800/60 border-2 border-white/20 p-4 rounded-xl">
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="input-container flex flex-col mb-3 m-2 ">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              className="bg-slate-700 rounded-xl py-4 px-2 no-spinner backdrop-blur-lg focus-within:outline-none "
              placeholder="Enter the title"
              value={expenses.title}
              onChange={(e) => {
                setExpenses((prevState) => ({
                  ...prevState,
                  title: e.target.value,
                }));
              }}
            />
          </div>

          <div className="input-container flex flex-col mb-3 ">
            <label htmlFor="category" className="" appearance-none>
              Category
            </label>
            <select
              id="category"
              className="bg-slate-700 rounded-xl py-4 px-2 no-spinner backdrop-blur-lg focus-within:outline-none m-2"
              name="category"
              value={expenses.category}
              onChange={(e) => {
                setExpenses((prevState) => ({
                  ...prevState,
                  category: e.target.value,
                }));
              }}>
              <option disabled value="">
                Select Category
              </option>
              <option value="grocery">Grocery</option>
              <option value="clothes">Clothes</option>
              <option value="bills">Bills</option>
              <option value="education">Education</option>
              <option value="medicine">Medicine</option>
            </select>
          </div>

          <div className="input-container">
            <label htmlFor="amount" className="">
              Amount
            </label>
            <input
              id="amount"
              className="bg-slate-700 rounded-xl py-4 px-2 no-spinner backdrop-blur-lg focus-within:outline-none m-2"
              type="number"
              placeholder="Enter the amount"
              value={expenses.amount}
              name="amount"
              onChange={(e) => {
                setExpenses((prevState) => ({
                  ...prevState,
                  amount: e.target.value,
                }));
              }}
            />
          </div>

          <button
            className="add-btn w-full rounded-xl text-black  bg-orange-500"
            type="submit"
            onClick={sum}>
            Add
          </button>
        </form>
      </div>
    </>
  );
};

export default ExpenseForm;
