"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

export default function ReadPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/books/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.log(err));
  }, [id]);

  // ✅ This MUST come BEFORE return
  if (book === null) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h2>Book Details</h2>
      <p>ID: {book.id}</p>
      <p>Title: {book.title}</p>
      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>Published: {book.publishedDate}</p>
      <p>In Stock: {book.inStock ? "Yes ✅" : "No ❌"}</p>
    </div>
  );
}
