import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import api from "../api";
import socket from "../socket";
import SendInput from "./SendInput";
import Messages from "./Messages";

function MessageContainer() {
  const { authUser, selectedUser } = useSelector((store) => store.user);
  const defaultAvatar = `${process.env.PUBLIC_URL}/userLogo.jpg`;
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const selectedUserIdRef = useRef(selectedUser?._id);

  useEffect(() => {
    selectedUserIdRef.current = selectedUser?._id;
  }, [selectedUser?._id]);

  useEffect(() => {
    if (!selectedUser?._id) {
      setMessages([]);
      return undefined;
    }

    let active = true;
    setMessages([]);
    setLoading(true);
    api.get(`/message/${selectedUser._id}`)
      .then((response) => {
        if (active) setMessages(response.data);
      })
      .catch((error) => {
        if (active) toast.error(error.response?.data?.message || "Could not load messages");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedUser?._id]);

  useEffect(() => {
    if (!authUser?._id) return undefined;

    let hasShownConnectionError = false;
    const handleNewMessage = (incomingMessage) => {
      const senderId = String(incomingMessage.senderId?._id || incomingMessage.senderId);
      const receiverId = String(incomingMessage.receiverId?._id || incomingMessage.receiverId);

      if (receiverId !== String(authUser._id)) return;
      if (senderId !== String(selectedUserIdRef.current)) {
        toast("You received a new message. Select that chat to read it.");
        return;
      }

      setMessages((currentMessages) => {
        if (currentMessages.some((message) => message._id === incomingMessage._id)) {
          return currentMessages;
        }
        return [...currentMessages, incomingMessage].sort(
          (left, right) => new Date(left.createdAt) - new Date(right.createdAt)
        );
      });
    };
    const handleConnectError = () => {
      if (!hasShownConnectionError) {
        toast.error("Live chat connection failed. Check that the backend is running.");
        hasShownConnectionError = true;
      }
    };
    const handleConnect = () => {
      hasShownConnectionError = false;
    };

    socket.on("new-message", handleNewMessage);
    socket.on("connect_error", handleConnectError);
    socket.on("connect", handleConnect);
    socket.connect();

    return () => {
      socket.off("new-message", handleNewMessage);
      socket.off("connect_error", handleConnectError);
      socket.off("connect", handleConnect);
      socket.disconnect();
    };
  }, [authUser?._id]);

  const sendMessage = async (content) => {
    try {
      const response = await api.post(`/message/send/${selectedUser._id}`, { message: content });
      setMessages((currentMessages) => [...currentMessages, response.data.message]);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not send message");
      return false;
    }
  };

  if (!selectedUser) {
    return (
      <div className="flex h-full items-center justify-center text-center text-white">
        Choose someone to start a conversation.
      </div>
    );
  }

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden">
      <div className="flex w-full items-center gap-3 rounded bg-zinc-700 px-4 py-2 text-white">
        <div className="relative">
          <div className="w-12 h-12 rounded-full overflow-hidden">
            <img
              src={selectedUser.profilePhoto || defaultAvatar}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = defaultAvatar;
              }}
              alt="user-profile"
              className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col flex-1">
          <p>{selectedUser.fullName || selectedUser.username}</p>
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto">
        <Messages
          messages={messages}
          currentUser={authUser}
          selectedUser={selectedUser}
          loading={loading}
        />
      </div>
      <SendInput onSend={sendMessage} />
    </div>
  )
}

export default MessageContainer
