"use client"; 

import { useState } from "react";
import { FiMail } from "react-icons/fi";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    name: "",
    address: "",
    content: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const InputField = ({ label, field, placeholder }: { label: string; field: string; placeholder: string }) => (
    <div className="flex flex-col gap-2 relative min-h-[80px]">
      {formData[field as keyof typeof formData] === "" ? (
        <label className="text-[#FF5C00] text-sm font-medium transition-all duration-300">
          {label}
        </label>
      ) : (
        <label className="text-gray-600 text-xs uppercase font-bold tracking-widest opacity-50 transition-all duration-300">
          {label} (Filled)
        </label>
      )}
      
      <input
        type="text"
        placeholder={placeholder}
        value={formData[field as keyof typeof formData]}
        onChange={(e) => handleChange(field, e.target.value)}
        className="bg-transparent border-b border-gray-800 py-2 text-white focus:border-[#FF5C00] outline-none transition-colors text-lg"
      />
    </div>
  );

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center gap-4 text-3xl font-bold tracking-tight">
        <FiMail className="text-white text-4xl" />
        <h1>
          Contact <span className="text-[#FF5C00]">Me</span>
        </h1>
      </div>

      <p className="text-gray-400 -mt-6">Let's get in touch!</p>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        <InputField label="Email" field="email" placeholder="Enter your email" />
        <InputField label="Phone" field="phone" placeholder="Enter your phone number" />

        <InputField label="Name" field="name" placeholder="Enter your name" />
        <InputField label="Address" field="address" placeholder="Enter your address" />

        <div className="flex flex-col gap-2 md:col-span-2 min-h-[120px]">
          {formData.content === "" ? (
            <label className="text-[#FF5C00] text-sm font-medium">Content</label>
          ) : (
            <label className="text-gray-600 text-xs uppercase font-bold opacity-50">Content (Filled)</label>
          )}
          <textarea
            placeholder="Write your message here..."
            value={formData.content}
            onChange={(e) => handleChange("content", e.target.value)}
            rows={4}
            className="bg-transparent border-b border-gray-800 py-2 text-white focus:border-[#FF5C00] outline-none transition-colors resize-none text-lg"
          ></textarea>
        </div>

        <div className="md:col-span-2 flex items-center gap-3 mt-4">
          <input 
            type="checkbox" 
            id="newsletter" 
            className="w-5 h-5 rounded border-gray-700 bg-transparent accent-[#FF5C00] cursor-pointer" 
          />
          <label htmlFor="newsletter" className="text-gray-300 text-sm cursor-pointer select-none">
            I would like to receive the newsletter.
          </label>
        </div>

        <button
          type="button"
          className="md:col-span-2 bg-[#FF5C00] hover:bg-orange-600 text-black font-extrabold py-4 px-8 rounded-xl mt-6 transition-all active:scale-95 shadow-lg tracking-wide text-xl"
        >
          Submit
        </button>
      </form>
    </div>
  );
}