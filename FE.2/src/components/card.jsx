import { useState, useEffect } from "react";
import { FaCheck } from "react-icons/fa";
import Cookies from "js-cookie";

const Card = ({ isOpen, isFormAdd, onCardOpen }) => {
  const [dataTask, setdataTask] = useState([]);
  const [statusTask, setstatusTask] = useState([false]);

  useEffect(() => {
    const getAlltask = async () => {
      try {
        const token = Cookies.get("token");
        const gettingData = await fetch("http://localhost:3000/task/", {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const result = await gettingData.json();
        setdataTask(result.data);
        console.log(result.data);
      } catch (err) {
        alert("failed get Task" + err.message);
        return;
      }
    };
    getAlltask();
  }, [isOpen, isFormAdd]);

  const completeOnetask = async (idTask) => {
    const token = Cookies.get("token");
    try {
      const response = await fetch("http://localhost:3000/task/complete", {
        method: "PATCH",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: idTask }),
      });
      if (!response.ok) {
        // Jika status 400 diterima, throw error untuk ditangkap di catch
        const errorData = await response.json(); // Coba ambil pesan error dari server
        throw new Error(errorData.message || "Server menolak request (400)");
      }
      const result = await response.json();
      console.log(result);
      onCardOpen();
    } catch (err) {
      alert("failed get Task" + err.message);
      return;
    }
  };

  return (
    <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
      <div className="flex justify-center items-center left-3.5 top-2.5 p-3">
        <h1 className="font-sans fixed top-6 left-1/2 font-bold text-3xl">
          Home
        </h1>
        <div className="">
          <div className="grid grid-cols-1 gap-1 absolute left-2/6 top-2 h-auto">
            {dataTask.map((data) => {
              const dataDate = data.dueDate.slice(0, 10);
              if (data.status != "Done") {
                return (
                  <div
                    key={data._id}
                    className="flex items-start gap-2 border-b pb-2 border-gray-200 w-4xl"
                  >
                    <button
                      onClick={() => completeOnetask(data._id)}
                      className={
                        "mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer border-red-400 "
                      }
                    >
                      <FaCheck className="text-sm w-fit h-fit transition-colors text-gray-200 hover:text-gray-700 " />
                    </button>

                    <div className="flex-1 min-w-0">
                      <h2
                        className={`text-lg font-semibold ${
                          data.completed
                            ? "text-gray-400 line-through"
                            : "text-gray-900"
                        }`}
                      >
                        {data.title}
                      </h2>
                      <p
                        className={`text-sm pb-1 ${
                          data.completed ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {data.description ? data.description : ""}
                      </p>
                      {dataDate && (
                        <div className="flex items-center text-sm h-auto text-gray-800">
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="h-auto mb-auto">{dataDate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Card;
