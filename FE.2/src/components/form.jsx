import { useState, useRef, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Cookies from "js-cookie";

const schema = z
  .object({
    title: z.string().min(3),
    description: z.string().max(50).optional(),
    priority: z.string().default("medium"),
    date: z.string(),
  })
  .superRefine((date) => {
    console.log(date.date);
  });

const Form = ({ isOpen, onClose }) => {
  const [nowDate, setNowDate] = useState("");
  const formRef = useRef(null);
  const form = useForm({ resolver: zodResolver(schema) });

  useEffect(() => {
    function formatLocalDate() {
      const date = new Date()
      console.log("Ok");
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      setNowDate(`${year}-${month}-${day}`)
      return `${year}-${month}-${day}`;
    }
    formatLocalDate()
    console.log(nowDate)
    function handleClickOutside(event) {
      if (formRef.current && !formRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const newTask = async (data) => {
    try {
      const token = Cookies.get("token");
      const addCall = await fetch("http://localhost:3000/task/new", {
        method: "POST",
        headers: {
          "Content-type": "Application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      const result = await addCall.json();
      console.log(result);
    } catch (err) {
      alert("failed add new Task" + err.message);
      return;
    }
  };

  const onSubmit = async (data) => {
    if (data == null) {
      return alert("fill the Form");
    }
    const payload = {
      title: data.title,
      description: data.description,
      priority: data.priority,
      dueDate: data.date,
    };
    newTask(payload);
    onClose();
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div
        ref={formRef}
        className="w-full max-w-lg p-8 bg-white rounded-lg border border-gray-200 "
      >
        {" "}
        {/* shadow-xl DIHAPUS */}
        <form
          method="POST"
          onSubmit={form.handleSubmit(onSubmit)}
          className="gap-6 flex flex-col"
        >
          {/* Title */}
          <label className="flex flex-col text-sm font-medium text-gray-700">
            Title :
            <input
              {...form.register("title")}
              type="text"
              placeholder="Title"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" // shadow-sm DIHAPUS
            />
          </label>

          {/* Description */}
          <label className="flex flex-col text-sm font-medium text-gray-700">
            Description :
            <input
              {...form.register("description")}
              type="text"
              placeholder="Description"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" // shadow-sm DIHAPUS
            />
          </label>

          {/* Priority Group (Radio Buttons) */}
          <div className="flex gap-6 items-center flex-wrap">
            <span className="text-sm font-medium text-gray-700 mr-2">
              Priority :
            </span>

            {/* Low */}
            <label className="flex items-center space-x-1 text-gray-600 text-sm">
              <input
                {...form.register("priority")}
                type="radio"
                name="priority"
                value="Low"
                className="text-green-600 focus:ring-green-500"
              />
              <span>low</span>
            </label>

            {/* Medium */}
            <label className="flex items-center space-x-1 text-gray-600 text-sm">
              <input
                {...form.register("priority")}
                type="radio"
                name="priority"
                value="Medium"
                defaultChecked
                className="text-yellow-600 focus:ring-yellow-500"
              />
              <span>medium</span>
            </label>

            {/* High */}
            <label className="flex items-center space-x-1 text-gray-600 text-sm">
              <input
                {...form.register("priority")}
                type="radio"
                name="priority"
                value="High"
                className="text-orange-600 focus:ring-orange-500"
              />
              <span>high</span>
            </label>

            {/* URGENT */}
            <label className="flex items-center space-x-1 text-gray-600 text-sm">
              <input
                {...form.register("priority")}
                type="radio"
                name="priority"
                value="Urgent"
                className="text-red-600 focus:ring-red-500"
              />
              <span>URGENT</span>
            </label>
          </div>

          {/* DueDate */}
          <label className="flex flex-col text-sm font-medium text-gray-700">
            DueDate :
            <input
              {...form.register("date")}
              type="date"
              min={nowDate}
              required={true}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" // shadow-sm DIHAPUS
            />
          </label>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full mt-4 py-2 px-4 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150" // shadow-sm DIHAPUS
          >
            Add
          </button>
          <button
            onClick={onClose}
            className="w-full py-2 px-4 border border-transparent rounded-md text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150" // shadow-sm DIHAPUS
          >
            Cose
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
