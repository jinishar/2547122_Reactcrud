import { useState } from "react";

export default function BookList({ books, onDelete, onEdit }) {
  const [editId, setEditId] = useState(null);
  const [newTitle, setNewTitle] = useState("");

  const handleEditClick = (book) => {
    setEditId(book.id);
    setNewTitle(book.title);
  };

  const handleSave = (id) => {
    onEdit(id, newTitle);
    setEditId(null);
  };

  return (
    <div className="grid gap-4">
      {books.map((book) => (
        <div key={book.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
          {editId === book.id ? (
            <>
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="border p-2 rounded"
              />
              <button
                onClick={() => handleSave(book.id)}
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Save
              </button>
            </>
          ) : (
            <>
              <span>{book.title}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditClick(book)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(book.id)}
                  className="bg-red-500 text-white px-5 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
