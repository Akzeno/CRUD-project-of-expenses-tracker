import { useState } from 'react'
import './App.css'
import ExpenseForm from './assets/components/ExpenseForm'
import ExpenseTable from './assets/components/ExpenseTable'
import expenseData from './expenseData'
import { useLocaleStorege } from './hooks/useLocaleStorege'

function App() {

  const [expense, setExpense] = useLocaleStorege("expense", {

    title: "",
    category: "",
    amount: "",
  });

  const [expenses, setExpenses] = useLocaleStorege("expenses", expenseData);
  const [editingRowID, setEditingRowId] = useLocaleStorege("editingRowID", "");


  return (
    <>
      <main>
        <h1>Track Your Expense</h1>


        <div className="expense-tracker">


          <ExpenseForm setExpenses={setExpenses} expense={expense} setExpense={setExpense} editingRowID={editingRowID} setEditingRowId={setEditingRowId} />

          <ExpenseTable expenses={expenses} setExpenses={setExpenses} setExpense={setExpense} setEditingRowId={setEditingRowId} />



        </div>
      </main>
    </>
  )
}

export default App
