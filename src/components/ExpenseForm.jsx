import React from "react";

const ExpenseForm = ({ setExpense }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const expense = { ...getFormData(e.target), id: crypto.randomUUID() };
    setExpense((prevExpense) => [...prevExpense, expense]);
    e.target.reset();
  };

  const getFormData = (form) => {
    const formData = new FormData(form);
    const data = {};
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    return data;
  };

  return (
    <>
      {" "}
      <div className="expense-tracker text-left  ">
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="input-container flex flex-col mb-3">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" className="border-1" />
          </div>
          <div className="input-container flex flex-col mb-3 ">
            <label htmlFor="category" className="">
              Category
            </label>
            <select id="category" className="border-1" name="category">
              <option hidden value="">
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
            <input id="amount" className="border-1" name="amount" />
          </div>
          <button className="add-btn border-1 w-full" type="submit">
            Add
          </button>
        </form>
      </div>
    </>
  );
};

export default ExpenseForm;
