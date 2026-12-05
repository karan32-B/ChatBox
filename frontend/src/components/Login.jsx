
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {useDispatch} from "react-redux";
import { setAuthUser } from '../redux/userSlice';
import api from "../api";

const Login = () => {
    const [user, setUser] = useState({
        username: '',
        password: '',
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/user/login", user);

            // if (res.data.success) {
            //     navigate('/');
            //     console.log(res);
            //     toast.success(res.data.message);
            // }

            setUser({
            username: '',
            password: '',
        });
            

            dispatch(setAuthUser(res.data));
            navigate("/chat");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                (error.request
                    ? "Cannot reach the chat server. Start the backend and check backend/.env."
                    : "Login failed")
            );
        }

        
        // setUser({
        //     username: '',
        //     password: '',
        // });
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border-gray-100">
                <h1 className="text-3xl font-bold text-center">Login</h1>
                <form onSubmit={onSubmitHandler} action="">
                    <div>
                        <label className='label p-2'>
                            <span className='text-base label-text'>Username</span>
                        </label>
                        <input
                            value={user.username}
                            onChange={(e) => setUser({ ...user, username: e.target.value })}
                            className='w-full input input-bordered h-10'
                            type="text"
                            placeholder="Vaishnavi321"
                        />
                    </div>
                    <div>
                        <label className='label p-2'>
                            <span className='text-base label-text'>Password</span>
                        </label>
                        <input
                            value={user.password}
                            onChange={(e) => setUser({ ...user, password: e.target.value })}
                            className='w-full input input-bordered h-10'
                            type="password"
                            placeholder="password"
                        />
                    </div>
                    <p className="text-center my-2">
                        Don't have an account?
                        <Link to="/signup"> Signup</Link>
                    </p>

                    <div>
                        
                        <button type="submit" className='btn w-full h-12 btn-primary border border-slate-700'>
                            Login

                        </button>
                        
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login
