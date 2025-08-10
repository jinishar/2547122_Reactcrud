// components/BookShow.jsx
import { useState } from "react";
import BookEdit from "./BookEdit";

export default function BookShow({ book, onDelete, onEdit }) {
  const [showEdit, setShowEdit] = useState(false);

  const handleDelete = () => onDelete(book.id);

  const handleEditSubmit = (newTitle) => {
    onEdit(book.id, newTitle);
    setShowEdit(false);
  };

  return (
    <div className="bg-white p-5 rounded shadow-md relative">
      {showEdit ? (
        <BookEdit book={book} onSubmit={handleEditSubmit} />
      ) : (
        <>
          <h3 className="text-xl font-semibold mb-2 text-gray-800">{book.title}</h3>
          <div className="flex justify-between">
            <button
              onClick={() => setShowEdit(true)}
              className="text-blue-600 font-medium hover:underline"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-red-600 font-medium hover:underline"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
