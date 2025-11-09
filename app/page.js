'use client'
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";
import './app.css'


export default function Home() {
  const [student, setStudent] = useState([]);

  useEffect(() => {
    async function getAllStudent() {
      try {
        const students = await axios.get("http://localhost:5000/books")
        console.log(students.data)
        setStudent(students.data)


      } catch (error) {
        console.log(error)
      }
    }
    getAllStudent()
  }, [])



  return (
    <>
      <h1 className="flex justify-center items-center italic text-5xl mt-20">Welcome to the dasboard!</h1>
      <div className="flex justify-center mt-10 font-large ">
        {student.map((id) => {
          return (
            <ul>
              <li>ID: {id.id}</li>
              <li>Title: {id.title}</li>
              <li>Author: {id.author}</li>
              <li>Category: {id.category}</li>
              <li>PublishedDate: {id.publishedDate}</li>
              <li>Price: {id.price}</li>
              <li>InStock: {id.inStock ? "Yes" : "No"}</li>
            </ul>

          )
        })}
      </div >
    </>
  );
}
