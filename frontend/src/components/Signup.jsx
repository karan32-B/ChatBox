import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from "../api";
import toast from "react-hot-toast";

const Signup = () => {
    const [user, setUser] = useState({
        fullName: "",
        username: "",
        age: "",
        password: "",
        confirmPassword: "",
        gender: "",
    });
    const navigate = useNavigate();

    // const handleCheckbox = (gender) => {
    //     setUser({ ...user, gender })
    // }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {

            const res = await api.post("/user/register", user);
            if (res.data.success) {
                navigate("/login");  // when successfully signup user then navigate(switch) to login page
                toast.success(res.data.message);  // pop-up

            }

        } catch (error) {
            toast.error(error?.response?.data?.message || error.message || "Signup failed");
        }

        // again cleanup all data from frontend
        setUser({
            fullName: "",
            username: "",
            age: "",
            password: "",
            confirmPassword: "",
            gender: "",
        })
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-100">
                <h1 className="text-3xl font-bold text-center text-gray-300">Signup</h1>

                {/* 1. Added onSubmit event listener */}
                <form onSubmit={onSubmitHandler} action="">
                    <div>
                        <label className='label p-2'>
                            <span className='text-base label-text'>Full Name</span>
                        </label>
                        <input
                            value={user.fullName}
                            onChange={(e) => setUser({ ...user, fullName: e.target.value })}
                            className='w-full input input-bordered h-10'
                            type="text"
                            placeholder=" Vaishnavi"
                        />
                    </div>

                    <div>
                        <label className='label p-2'>
                            <span className='text-base label-text'>Username</span>
                        </label>
                        <input
                            value={user.username}
                            onChange={(e) => setUser({ ...user, username: e.target.value })}
                            className='w-full input input-bordered h-10'
                            type="text"
                            placeholder=" Vaishnavi321"
                        />
                    </div>

                    <div>
                        <label className='label p-2'>
                            <span className='text-base label-text'>Age</span>
                        </label>
                        <input
                            value={user.age}
                            onChange={(e) => setUser({ ...user, age: e.target.value })}
                            className='w-full input input-bordered h-10'
                            type="number"
                            placeholder="25"
                            min="1"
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
                            placeholder=" ••••••••"
                        />
                    </div>

                    <div>
                        <label className='label p-2'>
                            <span className='text-base label-text'>Confirm Password</span>
                        </label>
                        <input
                            value={user.confirmPassword}
                            onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
                            className='w-full input input-bordered h-10'
                            type="password"
                            placeholder=" ••••••••"
                        />
                    </div>

                    <div className="flex items-center my-4 gap-4">
                        <label className="flex items-center cursor-pointer">
                            <span className="mr-2">Male</span>
                            <input
                                type="checkbox"
                                name="gender"
                                checked={user.gender === "male"}
                                onChange={() => setUser({ ...user, gender: "male" })}
                                className="radio radio-sm"
                            />
                        </label>
                        <label className="flex items-center cursor-pointer">
                            <span className="mr-2">Female</span>
                            <input
                                type="checkbox"
                                name="gender"
                                checked={user.gender === "female"}
                                onChange={() => setUser({ ...user, gender: "female" })}
                                className="radio radio-sm"
                            />
                        </label>
                    </div>

                    <p className="text-center text-sm my-2">
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-400 hover:underline">
                            Login
                        </Link>
                    </p>

                    {/* 2. Used w-full and h-12 to ensure proper sizing */}
                    <div className="mt-4">
                        
                            
                            <button type="submit" className='btn w-full h-12 btn-primary border border-slate-700'>
                                Signup
                            </button>
                        
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;