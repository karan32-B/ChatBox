import React, { useEffect, useRef } from "react";
import Message from "./Message";

function Messages({ messages, currentUser, selectedUser, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (loading) {
    return <div className="p-4 text-center text-white">Loading messages...</div>;
  }

  return (
    <div className="px-4">
      {messages.length === 0 ? (
        <p className="py-8 text-center text-white">No messages yet. Say hello!</p>
      ) : (
        messages.map((message) => (
          <Message
            key={message._id}
            message={message}
            currentUser={currentUser}
            selectedUser={selectedUser}
          />
        ))
      )}
      <div ref={bottomRef} />
    </div>
  )
}

export default Messages;
