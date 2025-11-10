'use client'
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Page() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    publishedDate: "",
    inStock: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/books", formData);
      alert("Book added successfully ");
      router.push("/");
    } catch (err) {
      console.log(err);
      alert("Failed to add book ");
    }
  };

  return (
    <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 w-96 rounded">
        <h2 className="text-xl font-semibold mb-3">Add New Book</h2>

        <form onSubmit={handleSubmit}>
          <input className="border p-2 w-full mb-2" placeholder="Id"
            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          />
          <input className="border p-2 w-full mb-2" placeholder="Title"
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />

          <input className="border p-2 w-full mb-2" placeholder="Author"
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          />

          <input className="border p-2 w-full mb-2" placeholder="Category"
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />

          <input className="border p-2 w-full mb-2" placeholder="Published Date"
            onChange={(e) => setFormData({ ...formData, publishedDate: e.target.value })}
          />
          <label className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={formData.inStock}
              onChange={(e) =>
                setFormData({ ...formData, inStock: e.target.checked })
              }
              className="mr-2"
            />
            In Stock
          </label>




          <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded w-full mt-2">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
