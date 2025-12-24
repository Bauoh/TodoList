import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import "./App.css";
import Dashboard from "./components/dashboard";
import Form from "./components/form";
import LoginForm from "./components/login";
import {
  HashRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  HashRouter,
} from "react-router";
import Home from "./pages/home";
import Today from "./pages/today";
import Complete from "./pages/complete";
import Upcoming from "./pages/upcoming";

function App() {
  const [isCardOpen, setIsCardopen] = useState(false)
  const [isLogin, setisLogin] = useState(false);
  const [isFormOpen, setisFormOpen] = useState(false);

  useEffect(() => {
    const getToken = Cookies.get("token")
    if(getToken) {
      setisLogin(true)
    }
    console.log("ok")
  },[])

  const handleOpenCard = () => {
    setIsCardopen((isCardOpen) => !isCardOpen)
    console.log("Ok close")
  }

  const handleAddTask = () => {
    console.log("ok");
    setisFormOpen(true);
  };

  const handleCloseTask = () => {
    setisFormOpen((isFormOpen) => !isFormOpen);
  };

  const handleLogin = () => {
    alert("login ok");
    setisLogin(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Routes>
        {/*(/login) */}
        <Route
          path="/login"
          element={
            isLogin ? <Navigate to="/" /> : <LoginForm onLogin={handleLogin} />
          }
        />

        <Route
          path="/"
          element={
            isLogin ? (
              <Home onAddTask={handleAddTask} isOpen={isCardOpen} isFormAdd={isFormOpen} onCardOpen={handleOpenCard} />
            ) : (
              <Navigate to="/login" />
            )
          }
        ></Route>
        <Route
          path="/today"
          element={
            isLogin ? (
              <Today onAddTask={handleAddTask} isOpen={isCardOpen} isFormAdd={isFormOpen}  />
            ) : (
              <Navigate to="/login" />
            )
          }
        ></Route>
        <Route
          path="/complete"
          element={
            isLogin ? (
              <Complete onAddTask={handleAddTask} isOpen={isCardOpen} isFormAdd={isFormOpen} onCardOpen={handleOpenCard} />
            ) : (
              <Navigate to="/login" />
            )
          }
        ></Route>
        <Route
          path="/upcoming"
          element={
            isLogin ? (
              <Upcoming onAddTask={handleAddTask} isOpen={isCardOpen} isFormAdd={isFormOpen} onCardOpen={handleOpenCard} />
            ) : (
              <Navigate to="/login" />
            )
          }
        ></Route>

        {/* 3. Handling Route yang tidak ditemukan */}
        <Route path="*" element={<Navigate to={isLogin ? "/" : "/login"} />} />
      </Routes>

      {/* 4. Render Modal/Form di luar Routes, tetapi terikat pada state global */}
      {isFormOpen ? (
        <div className="flex justify-center items-center fixed inset-0 z-50  bg-opacity-50">
          <Form isOpen={isFormOpen} onClose={handleCloseTask} />
        </div>
      ) : null}
    </div>

    // <div className="flex min-h-screen bg-gray-100">
    //   <Activity mode={!isLogin ? "visible" : "hidden"}>
    //     <div className="justify-center fixed top-48 bottom-1/2 left-1/3 right-1/3">
    //       <LoginForm onLogin={handleLogin} />
    //     </div>
    //   </Activity>
    //   <Activity mode={isLogin ? "visible" : "hidden"}>
    //     <div className="w-72">
    //       <Dashboard onAddTask={handleAddTask} />
    //     </div>
    //     <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
    //       <Card isOpen={isFormOpen} />
    //     </div>

    //     {isFormOpen ? (
    //       <div className="flex justify-center items-center fixed top-1/3 bottom-1/2 left-32 right-32 p-4">
    //         <Form isOpen={isFormOpen} onClose={handleCloseTask} />
    //       </div>
    //     ) : null}
    //   </Activity>
    // </div>
  );
}

export default App;
