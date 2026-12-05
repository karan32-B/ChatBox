import React, { useState } from "react";
import {IoSend} from "react-icons/io5";

function SendInput({ onSend }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const submitMessage = async (event) => {
    event.preventDefault();
    const content = text.trim();
    if (!content || sending) return;

    setSending(true);
    const sent = await onSend(content);
    if (sent) setText("");
    setSending(false);
  };

  return (
    <form onSubmit={submitMessage} className="w-full px-4 py-3 mt-auto">
      <div className="relative w-full">
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={2000}
          placeholder="send a message..."
          className="border text-sm rounded-full block w-full p-3 border-zinc-500 bg-gray-600 text-white pr-12"
        />
        <button type="submit" disabled={!text.trim() || sending} aria-label="Send message" className="absolute inset-y-0 right-0 flex items-center pr-4 text-white disabled:opacity-50">
          <IoSend />
        </button>
      </div>
    </form>
  )
}

export default SendInput
