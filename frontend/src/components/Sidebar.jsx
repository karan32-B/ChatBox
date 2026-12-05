import React from 'react';
import { IoSearchSharp } from "react-icons/io5";
import OtherUsers from "./OtherUsers";
import toast from "react-hot-toast"
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser, setOtherUsers, setSelectedUser } from "../redux/userSlice";
import api from "../api";

const Sidebar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { authUser } = useSelector((store) => store.user);
    const defaultAvatar = `${process.env.PUBLIC_URL}/userLogo.jpg`;

    const logoutHandler = async()=>{  
        try {
            const res = await api.post("/user/logout");
            dispatch(setAuthUser(null));
            dispatch(setOtherUsers(null));
            dispatch(setSelectedUser(null));
            navigate("/login");
            toast.success(res.data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || "Logout failed");
        }
    }

    return (
        <div className="w-80 flex-shrink-0 border-r border-slate-500 p-4 flex flex-col h-full overflow-hidden">
            <form action="" className="flex items-center gap-2">
                <input
                    className="input input-bordered rounded-md" type="text"
                    placeholder="search..."
                />
                <button type="submit" className="btn  bg-zinc-700 text-white">
                    <IoSearchSharp className="w-6 h-6 outline-none" />

                </button>

            </form>
            <div className="divider px-3"></div>
            <div className="mt-2 flex-1 min-h-0 overflow-y-auto">
                <OtherUsers />
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-slate-500 pt-4">
                <img
                    src={authUser?.profilePhoto || defaultAvatar}
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = defaultAvatar;
                    }}
                    alt={`${authUser?.fullName || "Your"} profile`}
                    className="h-10 w-10 rounded-full object-cover"
                />
                <span className="min-w-0 flex-1 truncate text-sm text-white">
                    {authUser?.fullName || authUser?.username}
                </span>
                <button onClick={logoutHandler} className='btn btn-sm bg bg-white rounded-md'>Logout</button>
            </div>
        </div>
    )
}

export default Sidebar;