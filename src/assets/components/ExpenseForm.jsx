import React, { useState } from 'react'
import Input from './Input';
import Select from './Select';

const ExpenseForm = ({ setExpenses, expense, setExpense, editingRowID, setEditingRowId }) => {





    const [errors, setErrors] = useState({});

    const validationConfig = {
        title: [
            { required: true, message: "Please enter title" },
            { minLength: 2, message: "Title should be at least 2 charactors long" }

        ],
        category: [
            { required: true, message: "Please enter category" },
        ],

        amount: [
            { required: true, message: "Please enter amount" },
            { pattern: /^[1-9]\d*(\.\d+)?$/, message: "enter only valid numbers okey!" },
        ],
    }


    const validate = (formData) => {
        const errorData = {}

        Object.entries(formData).forEach(([key, value]) => {

            validationConfig[key].some((rule) => {
                // console.log(rule)
                if (rule.required && !value) {
                    errorData[key] = rule.message;
                    return true;
                }
                if (rule.minLength && value.length < rule.minLength) {
                    errorData[key] = rule.message;
                    return true;
                }

                if (rule.pattern && !rule.pattern.test(value)) {
                    errorData[key] = rule.message;
                    return true;
                }
            })

        })



        setErrors(errorData);

        return errorData;
    }



    const handleSubmit = (e) => {

        e.preventDefault();

        const validateResult = validate(expense);

        if (Object.keys(validateResult).length) return;

        if (editingRowID) {

            setExpenses((prevState) =>
                prevState.map((prevExpense) => {
                    if (prevExpense.id === editingRowID) {

                        return { ...expense, id: editingRowID }
                    }
                    return prevExpense;
                })
            )

            setEditingRowId("");

            setExpense({

                title: "",
                category: "",
                amount: "",
            });

            return;
        }

        setExpenses((prevstate) => [...prevstate, { ...expense, id: crypto.randomUUID() }]);

        setExpense({

            title: "",
            category: "",
            amount: "",
        })
    }

    // console.log(expense);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setExpense((prevState) => (
            {
                ...prevState, [name]: value

            })
        )
        setErrors({});
    }

    return (


        <form className="expense-form" onSubmit={handleSubmit}>



            <Input
                label="Title"
                id="title"
                name="title"
                value={expense.title}
                onChange={handleChange}
                error={errors.title}
            />

            <Select
                label="Category"
                id="category"
                name="category"
                value={expense.category}
                onChange={handleChange}
                options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
                defaultOption="Select category "
                error={errors.category}
            />

            <Input
                label="Amount"
                id="amount"
                name="amount"
                value={expense.amount}
                onChange={handleChange}
                error={errors.amount}
            />
            <button className="add-btn" >
                {
                    editingRowID ? "Save" : "Add"
                }
            </button>
        </form>

    )
}

export default ExpenseForm
