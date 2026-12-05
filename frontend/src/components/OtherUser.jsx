import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../redux/userSlice';

function OtherUser({ user }) {
    const dispatch = useDispatch();
    const { selectedUser } = useSelector((store) => store.user);
    const defaultAvatar = `${process.env.PUBLIC_URL}/userLogo.jpg`;

    const selectUserHandler = (user) => {
        dispatch(setSelectedUser(user));
    };

    return (
        <div
            onClick={() => selectUserHandler(user)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") selectUserHandler(user);
            }}
            className={`flex gap-3 items-center hover:bg-zinc-200 rounded p-2 cursor-pointer ${selectedUser?._id === user._id ? 'bg-zinc-200' : ''}`}
        >
            <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                        src={user?.profilePhoto || defaultAvatar}
                        onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = defaultAvatar;
                        }}
                        alt="user-profile"
                        className="w-full h-full object-cover"
                    />
                </div>
                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500"></span>
            </div>
            <div className="flex flex-col flex-1">
                <div className="flex justify-between gap-2">
                    <p className="font-medium text-gray-800">
                        {user?.fullName || user?.username || 'Unknown user'}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default OtherUser;
