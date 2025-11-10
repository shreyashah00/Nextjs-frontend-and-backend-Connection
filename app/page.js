'use client'
import { useEffect, useState } from "react";
import axios from "axios";
import './app.css';
import Link from "next/link";

export default function Home() {
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    async function getAllBooks() {
      try {
        const response = await axios.get("http://localhost:5000/books");
        setBookData(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    getAllBooks(); 
  }, []);


  const handleDelete = async (id) => {
    if (window.confirm("Delete this book?")) {
      await axios.delete(`http://localhost:5000/books/${id}`);
      const newBookList = bookData.filter(book => book.id !== id);
      setBookData(newBookList);
    }
  };

  return (
    <>
      <h1 className="flex justify-center items-center italic text-5xl mt-5">
        Welcome to the dashboard!
      </h1>

      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg p-6 mt-10">

        <div className="flex justify-end mb-6">
          <Link href="/create" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Add Book +
          </Link>
        </div>

        <table className="w-full border-collapse border border-gray-300 shadow-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-3 font-semibold">ID</th>
              <th className="border border-gray-300 p-3 font-semibold">Title</th>
              <th className="border border-gray-300 p-3 font-semibold">Author</th>
              <th className="border border-gray-300 p-3 font-semibold">Category</th>
              <th className="border border-gray-300 p-3 font-semibold">Published</th>
              <th className="border border-gray-300 p-3 font-semibold">In Stock</th>
              <th className="border border-gray-300 p-3 font-semibold">Edit</th>
              <th className="border border-gray-300 p-3 font-semibold">Delete</th>
            </tr>
          </thead>

          <tbody>
            {bookData.map((book) => (
              <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                <td className="border border-gray-300 p-3">{book.id}</td>
                <td className="border border-gray-300 p-3">{book.title}</td>
                <td className="border border-gray-300 p-3">{book.author}</td>
                <td className="border border-gray-300 p-3">{book.category}</td>
                <td className="border border-gray-300 p-3">{book.publishedDate}</td>
                <td className="border border-gray-300 p-3">{book.inStock ? "Yes" : "No"}</td>

                <td className="border border-gray-300 p-3">
                  <Link href={`/read/${book.id}`}>
                    <button className="bg-green-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors">
                      Read
                    </button>
                  </Link>
                </td>


                <td className="border border-gray-300 p-3">
                  <Link href={`/update/${book.id}`}>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors">
                      Edit
                    </button>
                  </Link>
                </td>

                <td className="border border-gray-300 p-3">
                  <button
                    onClick={() => handleDelete(book.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}