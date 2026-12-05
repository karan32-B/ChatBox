import React from 'react'
import { useEffect } from 'react'
import toast from "react-hot-toast";
import api from "../api";
import { useDispatch } from 'react-redux';
import { setOtherUsers } from '../redux/userSlice';

function useGetOtherUsers() {


    const dispatch = useDispatch();  // use useDispatch to dispatch the action to the redux store

    useEffect(() => {   // use useEffect to fetch other users from the backend and set them in state
        // use useeffect because we call network call
        const fetchOtherUsers = async () => {
            try {
                const res = await api.get("/user/");
                dispatch(setOtherUsers(res.data));


            } catch (error) {
                toast.error(error.response?.data?.message || "Could not load people");
            }
        };

        fetchOtherUsers();
    }, [dispatch]);
}

export default useGetOtherUsers
