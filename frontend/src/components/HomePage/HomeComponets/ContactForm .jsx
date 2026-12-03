"use client"
import React, { useEffect, useState } from 'react';
import { useToast } from "@/components/ui/use-toast";
import { BASE_URL, contact, apiConnector } from "@/lib/services/apis";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const { toast } = useToast();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation check
    for (const key in formData) {
      if (formData[key] === "") {
        toast({
          variant: "error",
          title: `Please fill out the ${key} field.`,
        });
        return;
      }
    }

    // Add default values for unused fields
    const dataToSubmit = {
      ...formData,
      contactAs: "NA",
      entity: "NA",
      message: "NA",
    };

    try {
 

      const response = await apiConnector({
        method: "POST",
        url: `${BASE_URL}${contact.createContactEnquery}`,
        bodyData: dataToSubmit,
      });

      if (response.data.success) {
        toast({
          variant: "success",
          title: "Contact form submitted successfully!",
        });
      } else {
        toast({
          variant: "error",
          title: "Error",
          description: response.message || "An error occurred while submitting the form.",
        });
      }

      
    

    } catch (error) {
      toast({
        variant: "error",
        title: "Error",
        description: "An error occurred while submitting the form.",
      });
    }

    // Clear form fields
    // setFormData({
    //   name: "",
    //   email: "",
    //   phone: "",
    // });
  };



  return (
    <div className="flex items-center text-black justify-center w-full ">
      <div className="bg-black bg-opacity-70 p-8 rounded-lg min-w-[380px] w-full shadow-lg ">
        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <div>
            <label className="text-white block mb-2 ml-2" htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              className="w-full p-2 px-6 rounded-xl h-14 border-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="text-white block mb-2 ml-2" htmlFor="phone">Mobile</label>
            <input
              type="text"
              id="phone"
              className="w-full p-2 px-6 rounded-xl h-14 border-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your mobile number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="text-white block mb-2 ml-2" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="w-full p-2 px-6 rounded-xl h-14 border-none focus:ring-2 focus:ring-blue-800"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-2 rounded-xl h-14 mt-4 hover:bg-blue-900"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
