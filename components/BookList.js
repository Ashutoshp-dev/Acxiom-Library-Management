"use client";

export default function BookList({ books, toggleBook, isAdmin }) {
  if (!books.length) return <p className="text-center mt-10 text-gray-500">No books found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-6">
      {books.map((book) => (
        <div key={book.id} className="p-4 bg-white shadow-md rounded-xl border border-gray-200">
          <h2 className="font-semibold text-black text-lg">{book.title}</h2>
          <p className="text-sm text-gray-600 mt-1">{book.category}</p>
          <p className={`mt-2 text-sm font-medium ${book.available ? "text-green-600" : "text-red-500"}`}>
            {book.available ? "Available" : "Unavailable"}
          </p>

          {isAdmin && (
            <button onClick={() => toggleBook(book.id)} className="mt-3 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm">
              Toggle Availability
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
