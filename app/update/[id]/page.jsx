'use client'
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

export default function UpdatePage() {
    const { id } = useParams();
    const router = useRouter();

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        category: "",
        publishedDate: "",
        inStock: false,
    });

    useEffect(() => {
        axios.get(`http://localhost:5000/books/${id}`)
            .then(res => setFormData(res.data))
            .catch(err => console.log(err));
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:5000/books/${id}`, formData)
            .then(() => {
                alert("Updated Successfully ");
                router.push("/"); 
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Edit Book</h2>

            <form onSubmit={handleSubmit}>
                <input className="border p-2 w-full mb-2" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                <input className="border p-2 w-full mb-2" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} />
                <input className="border p-2 w-full mb-2" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
                <input className="border p-2 w-full mb-2" value={formData.publishedDate} onChange={(e) => setFormData({ ...formData, publishedDate: e.target.value })} />
                
                <label className="flex items-center mb-2">
                    <input
                        type="checkbox"
                        checked={formData.inStock}
                        onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                        className=""
                    />
                    In Stock
                </label>

                <button className="bg-blue-600 text-white px-4 py-2 rounded mt-2">Update</button>
            </form>
        </div>
    );
}
