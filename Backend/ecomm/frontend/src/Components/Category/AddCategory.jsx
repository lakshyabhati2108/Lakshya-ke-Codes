import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { MdOutlineDriveFolderUpload } from "react-icons/md";

export default function AddCategory() {
    const [selectedImage, setSelectedImage] = useState(null);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const formHandler = (event) => {
        event.preventDefault();
        const form = new FormData(event.target);

        axios
            .post("http://localhost:8000/api/category/create", form)
            .then((res) => {
                console.log(res.data);
                toast.success(res.data._message)
            })
            .catch((error) => {
                console.error(error);
                toast.error("Failed to insert data.");
            });
    };

    return (
        <section className="w-full">
            {/* Breadcrumb */}
            <nav className="flex border-b bg-white px-6 py-3 shadow-sm">
                <ol className="inline-flex items-center space-x-2 text-gray-600">
                    <li>
                        <a href="#" className="text-md font-medium hover:text-indigo-600">
                            Home
                        </a>
                    </li>
                    <li>/</li>
                    <li>
                        <a href="#" className="text-md font-medium hover:text-indigo-600">
                            Category
                        </a>
                    </li>
                    <li>/</li>
                    <li className="font-semibold text-gray-900">Add Category</li>
                </ol>
            </nav>

            {/* Body */}
            <div className="w-full min-h-[680px] px-5 bg-slate-50 py-10">
                <div className="mx-auto">
                    <h3 className="text-[24px] font-semibold bg-gradient-to-r from-indigo-600 to-indigo-500 py-3 px-5 rounded-t-lg text-white border border-indigo-500">
                        Add New Category
                    </h3>

                    <form
                        onSubmit={formHandler}
                        className="border border-slate-200 border-t-0 gap-6 flex bg-white p-6 rounded-b-lg shadow-sm"
                        encType="multipart/form-data"
                    >
                        {/* IMAGE AREA */}
                        <div className="flex flex-col">
                            <label className="block mb-2 text-md font-medium text-gray-700">
                                Image
                            </label>
                            <div className="relative w-60 h-60 border border-slate-200 rounded-lg overflow-hidden shadow bg-slate-100">
                                {!selectedImage && (
                                    <div className="relative w-full z-0 h-full overflow-hidden bg-slate-200 rounded-lg flex flex-col items-center justify-center gap-4">
                                        <div className="absolute inset-0 bg-slate-300 animate-pulse"></div>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_1.8s_linear_infinite]"></div>
                                        <div className="relative z-10 flex flex-col items-center gap-3">
                                            <MdOutlineDriveFolderUpload className="text-slate-600" size={55} />
                                            <div className="w-28 h-3 bg-slate-400 rounded-full"></div>
                                            <div className="w-20 h-3 bg-slate-400 rounded-full"></div>
                                        </div>
                                    </div>
                                )}

                                {selectedImage && (
                                    <img
                                        src={selectedImage}
                                        alt="Selected"
                                        className="w-full h-full object-cover"
                                    />
                                )}

                                <input
                                    type="file"
                                    name="CategoryImage"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="absolute inset-0 z-10 opacity-0 cursor-pointer"
                                />
                            </div>
                        </div>

                        {/* FORM FIELDS */}
                        <div className="basis-[100%]">
                            {/* Category Name */}
                            <div className="mb-6">
                                <label className="block mb-2 text-md font-medium text-gray-700">
                                    Category Name
                                </label>
                                <input
                                    type="text"
                                    name="CategoryName"
                                    autoComplete="off"
                                    required
                                    className="text-[17px] border border-slate-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 block w-full py-2.5 px-3"
                                    placeholder="Enter category name"
                                />
                            </div>

                            {/* Order */}
                            <div className="mb-6">
                                <label className="block mb-2 text-md font-medium text-gray-700">
                                    Order
                                </label>
                                <input
                                    type="number"
                                    name="order"
                                    min={1}
                                    autoComplete="off"
                                    required
                                    className="text-[17px] border border-slate-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 block w-full py-2.5 px-3"
                                    placeholder="Enter order number"
                                />
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="mt-3 cursor-pointer text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-md px-6 py-2.5 shadow-sm transition-all"
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}