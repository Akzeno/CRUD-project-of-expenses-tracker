import React from 'react'

function ContextMenu({ ctxMenuPosition, setCtxMenuPosition, setExpenses, rowId, setExpense, expenses, setEditingRowId }) {

    // console.log(expenses)

    if (!ctxMenuPosition.left) return;

    return (

        <div className="context-menu" style={ctxMenuPosition}>

            <div onClick={(e) => {
                // console.log("edit ;)", rowId)
                setEditingRowId(rowId);
                const { title, category, amount } = expenses.find((expence) => expence.id === rowId);
                // console.log(foundExpence);

                setExpense({ title, category, amount });

                setCtxMenuPosition({});
            }}>Edit</div>

            <div onClick={(e) => {
                setExpenses((prevstate) => prevstate.filter((expense) => expense.id !== rowId))
                setCtxMenuPosition({});
            }}>Delete</div>

        </div >

    )
}

export default ContextMenu
