// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, { useEffect, useState } from "react";
import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import api from "./api";
import Signup from './components/Signup';
import Login from './components/Login';
import HomePage from './components/HomePage';
import { setAuthStatus, setAuthUser } from "./redux/userSlice";

function AuthenticatedHome() {
  const { authUser, authStatus } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const [authAttempt, setAuthAttempt] = useState(0);

  useEffect(() => {
    if (authStatus !== "checking") return undefined;

    let active = true;
    const restoreSession = async () => {
      try {
        const response = await api.get("/user/me");
        if (active) dispatch(setAuthUser(response.data));
      } catch (error) {
        if (!active) return;
        if (error.response?.status === 401 || error.response?.status === 404) {
          dispatch(setAuthUser(null));
        } else {
          dispatch(setAuthStatus("error"));
          toast.error("Unable to connect to the chat server");
        }
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, [authAttempt, authStatus, dispatch]);

  if (authStatus === "checking") {
    return <div className="p-8 text-center text-white">Checking your session...</div>;
  }
  if (authStatus === "error") {
    return (
      <div className="p-8 text-center text-white">
        <p>Could not check your session. Check that the server is running.</p>
        <button
          className="btn mt-4"
          onClick={() => {
            dispatch(setAuthStatus("checking"));
            setAuthAttempt((attempt) => attempt + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  }
  return authUser ? <HomePage /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/chat" element={<AuthenticatedHome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
