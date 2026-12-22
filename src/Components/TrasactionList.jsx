import React, { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

const TrasactionList = ({ transactions, setTransactions }) => {
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "food",
    date: "",
  });
  const handleEdit = (item) => {
    setEditId(item.id);
    setEditForm({
      title: item.title,
      amount: item.amount,
      type: item.type,
      category: item.category,
      date: item.date,
    });
  };
  const handleUpdate = async () => {
    const response = await fetch(
      `http://localhost:3500/transactions/${editId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editForm),
      },
    );
    const updatedTransaction = await response.json();

    setTransactions(
      transactions.map((item) =>
        item.id === editId ? updatedTransaction : item,
      ),
    );

    setEditId(null);
  };
  const handleDelete = async (id) => {
    await fetch(`http://localhost:3500/transactions/${id}`, {
      method: "DELETE",
    });
    setTransactions(transactions.filter((item) => item.id !== id));
  };
  return (
    <>
      <h2 className="history-heading">Transaction History</h2>
      {transactions.map((item, index) => {
        return (
          <div className="transaction-card" key={item.id}>
            {editId === item.id ? (
              <div>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(event) =>
                    setEditForm({ ...editForm, title: event.target.value })
                  }
                />
                <input
                  type="number"
                  value={editForm.amount}
                  onChange={(event) =>
                    setEditForm({
                      ...editForm,
                      amount: event.target.value,
                    })
                  }
                />
                <select
                  value={editForm.type}
                  onChange={(event) =>
                    setEditForm({
                      ...editForm,
                      type: event.target.value,
                    })
                  }
                >
                  <option value="Income">Income</option>
                  <option value="Expense">Expense</option>
                </select>
                <select
                  value={editForm.category}
                  onChange={(event) =>
                    setEditForm({
                      ...editForm,
                      category: event.target.value,
                    })
                  }
                >
                  <option value="food">Food</option>
                  <option value="shopping">Shopping</option>
                  <option value="hospital">Hospital</option>
                  <option value="groceries">Groceries</option>
                  <option value="salary">Salary</option>
                </select>
                <input
                  type="date"
                  value={editForm.date}
                  onChange={(event) =>
                    setEditForm({
                      ...editForm,
                      date: event.target.value,
                    })
                  }
                />
                <button onClick={handleUpdate}>Save Changes</button>
              </div>
            ) : (
              <>
                <p>
                  {index + 1}. Title: {item.title}
                </p>
                <p>Amount: {item.amount}</p>
                <p>Type: {item.type}</p>
                <p>Category: {item.category}</p>
                <p>Date: {item.date}</p>
                <button className="edit-btn" onClick={() => handleEdit(item)}>
                  <FaEdit />
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  <FaTrash />
                </button>
              </>
            )}
          </div>
        );
      })}
    </>
  );
};

export default TrasactionList;
