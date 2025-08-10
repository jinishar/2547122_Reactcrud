import { useState } from "react";

export default function BookCreate({ onCreate }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md flex gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded"
        placeholder="Enter book title"
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded">Add</button>
    </form>
  );
}
