import { ArrowDown, ArrowUp } from "lucide-react";
import React from "react";

const ExpenseTable = ({ expense, totalAmount }) => {
  return (
    <div>
      <table className="bg-slate-800/60 text rounded-2xl w-full">
        <thead>
          <tr>
            <th className="px-8 py-2 ">Title</th>
            <th className="px-8 py-2 ">
              <p className="relative">Filter</p>
              <ul className="font-light bg-slate-700 absolute rounded-xl cursor-pointer ">
                <li className="hover:bg-slate-500 rounded-xl p-3">All</li>
                <li className="hover:bg-slate-500 rounded-xl p-3">Grocery</li>
                <li className="hover:bg-slate-500 rounded-xl p-3">Clothes</li>
                <li className="hover:bg-slate-500 rounded-xl p-3">Bills</li>
                <li className="hover:bg-slate-500 rounded-xl p-3">Education</li>
                <li className="hover:bg-slate-500 rounded-xl p-3">Medicine</li>
              </ul>
            </th>
            <th className="amount-column px-8 py-2 ">
              <div>
                <span className="mx-2">Amount</span>
                <ArrowUp width={15} />
                <ArrowDown width={15} />
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {expense.map(({ id, title, category, amount }, index) => {
            {
              return (
                <tr
                  key={id}
                  className="odd:bg-slate-600 even:bg-slate-700 hover:bg-slate-500 transition">
                  <td>{title}</td>
                  <td>{category}</td>
                  <td>₹{amount}</td>
                </tr>
              );
            }
          })}
          <tr>
            <th className="px-8 py-4">Total</th>
            <th></th>
            <th> {totalAmount}</th>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;
