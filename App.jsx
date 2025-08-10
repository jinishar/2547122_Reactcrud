import { useState } from "react";
import BookList from "./components/BookList";
import BookCreate from "./components/BookCreate";

export default function App() {
  const [books, setBooks] = useState([
  ]);

  const bookCreate = (title) => {
    const updatedBooks = [
      ...books,
      { id: Math.round(Math.random() * 9999), title }
    ];
    setBooks(updatedBooks);
  };

  const deleteBookById = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const editBookById = (id, newTitle) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, title: newTitle } : book
      )
    );
  };

  return (
    <div className="min-h-screen bg-green-100 p-6">
      <div className="flex justify-center mb-8">
        <BookCreate onCreate={bookCreate} />
      </div>
      <div className="flex justify-center">
        <BookList books={books} onDelete={deleteBookById} onEdit={editBookById} />
      </div>
    </div>
  );
}
