import React from 'react';
import OtherUser from './OtherUser.jsx';
import useGetOtherUsers from '../hooks/useGetOtherUsers.jsx';
import { useSelector } from 'react-redux';

const OtherUsers = () => {
    useGetOtherUsers();

    const { otherUsers } = useSelector((store) => store.user);

    if (otherUsers === null) {
        return <div className="text-sm text-gray-500">Loading people...</div>;
    }
    if (otherUsers.length === 0) {
        return <div className="text-sm text-gray-500">No other users found</div>;
    }

    return (
        <div className="overflow-auto flex-1">
            {otherUsers.map((user) => (
                <OtherUser key={user._id} user={user} />
            ))}
        </div>
    );
};

export default OtherUsers;
