import { useEffect, useState } from "react";
import API from "../services/api";

function Books() {
  const [books, setBooks] = useState([]);

  // Get user ID from JWT token
  const getUserId = () => {
    const token = localStorage.getItem("access");
    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.user_id;
  };

  // Fetch books from backend
  const fetchBooks = async () => {
    try {
      const res = await API.get("/books/");
      setBooks(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Request book API
  const requestBook = async (bookId) => {
    try {
      const userId = getUserId();

      if (!userId) {
        alert("Please login again");
        return;
      }

      await API.post("/requests/create/", {
        student: userId,
        book: bookId,
      });

      alert("Book Requested Successfully ✅");

    } catch (error) {
      console.log(error.response?.data);
      alert("Request Failed ❌");
    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Available Books 📚
      </h1>

      {books.length === 0 ? (
        <p>No books available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {books.map((book) => (
            <div
              key={book.id}
              className="border p-4 rounded-lg shadow bg-white"
            >

              <h2 className="text-xl font-bold">
                {book.title}
              </h2>

              <p>
                <b>Author:</b> {book.author}
              </p>

              <p>
                <b>Category:</b> {book.category}
              </p>

              <p>
                <b>ISBN:</b> {book.isbn}
              </p>

              <p className="mt-2 text-green-600">
                Available: {book.available_quantity}
              </p>

              <button
                onClick={() => requestBook(book.id)}
                className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Request Book
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Books;