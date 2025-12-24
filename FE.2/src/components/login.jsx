import { useState, useRef, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Cookies from "js-cookie";

const schema = z.object({
  username: z.string(),
  password: z.string().min(8),
});

const LoginForm = ({ onLogin }) => {
  const [datas, setDatas] = useState("");
  const form = useForm({ resolver: zodResolver(schema) });

  const isLogin = async (payload) => {
    try {
      const Login = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await Login.json();
      Cookies.set("token", result.data);
      if (result != "invalid user") {
        onLogin();
      }
      console.log(result);
    } catch (err) {
      alert("failed Login" + err.message);
      return;
    }
  };

  const onSubmit = async (data) => {
    if (data == null) {
      return alert("fill the Form");
    }
    console.log(data);
    isLogin(data);
  };

  const Login = () => {
    try {
    } catch (err) {}
  };

  return (
    <div className="flex justify-center items-center fixed left-1/3 right-1/3 top-1/3">
      <div className="w-full max-w-lg p-8 bg-white rounded-lg border border-gray-200 ">
        <form
          method="POST"
          onSubmit={form.handleSubmit(onSubmit)}
          className="gap-6 flex flex-col"
        >
          <label className="flex flex-col text-sm font-medium text-gray-700">
            username :
            <input
              {...form.register("username")}
              type="text"
              placeholder="Title"
              required={true}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" // shadow-sm DIHAPUS
            />
          </label>

          <label className="flex flex-col text-sm font-medium text-gray-700">
            password :
            <input
              {...form.register("password")}
              type="text"
              placeholder="Description"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" // shadow-sm DIHAPUS
            />
          </label>

          <button
            type="submit"
            className="w-full mt-4 py-2 px-4 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150" // shadow-sm DIHAPUS
          >
            login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
