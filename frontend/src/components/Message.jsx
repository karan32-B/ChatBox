import React from "react";

function Message({ message, currentUser, selectedUser }) {
  const senderId = message.senderId?._id || message.senderId;
  const isIncoming = String(senderId) !== String(currentUser?._id);
  const sender = isIncoming ? selectedUser : currentUser;
  const defaultAvatar = `${process.env.PUBLIC_URL}/userLogo.jpg`;
  const time = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <div className={`flex ${isIncoming ? 'justify-start' : 'justify-end'} my-3`}>
      <div className="max-w-[75%]">
        {isIncoming && (
          <div className="mb-1 flex items-center gap-2 text-xs text-zinc-300">
            <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-zinc-600">
              <img
                alt={`${sender?.fullName || "User"} avatar`}
                src={sender?.profilePhoto || defaultAvatar}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = defaultAvatar;
                }}
                className="w-full h-full object-cover"
              />
            </div>
            <span>{sender?.fullName || sender?.username}</span>
          </div>
        )}
        <div className="mb-1 text-right">
          <time className="text-xs opacity-70 text-white">{time}</time>
        </div>

        <div className={`rounded-2xl px-4 py-2 shadow-sm ${isIncoming ? 'bg-zinc-700 text-white' : 'bg-emerald-500 text-white'}`}>
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{message.message}</p>
        </div>
      </div>
    </div>
  )
}

export default Message
