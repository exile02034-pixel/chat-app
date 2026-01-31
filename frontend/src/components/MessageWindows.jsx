import React, { useEffect, useState, useRef } from "react";
import { useConvo } from "../hooks/useConvo";

function MessageWindows({ selectedUser, socket }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [convoId, setConvoId] = useState(null);
  const [cursor, setCursor] = useState(null);   
  const [hasMore, setHasMore] = useState(true);
  const [loadingOlder, setLoadingOlder] = useState(false)
  const { getConvo, sendMessage } = useConvo();

  const messageEndRef = useRef(null)
  const fetchMessage = async (cursorToUse = null) => {
  try {
    if (!selectedUser?._id) return;

    const result = await getConvo({ 
      id: selectedUser._id, 
      cursor: cursorToUse, 
      limit: 20 
    });

    setConvoId(result.result.convo.convoId);

    if (cursorToUse) {
      setMessages(prev => [...result.result.messages, ...prev]);
    } else {
 
      setMessages(result.result.messages ?? []);
    }

    setCursor(result.result.pagination.nextCursor);
    setHasMore(result.result.pagination.hasMore);

  } catch (err) {
    alert(err.message);
  }
};

const handleScroll = (e) => {
  const top = e.target.scrollTop;
  if (top === 0 && hasMore && !loadingOlder) {
  
    setLoadingOlder(true);
    fetchMessage(cursor).finally(() => setLoadingOlder(false));
  }
};

const scrollToBottom = () => {
  messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
};

useEffect(() => {
  if (messages.length === 0) return;


  const timer = setTimeout(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, 0);

  return () => clearTimeout(timer);
}, [messages]);


  useEffect(() => {
    if (!selectedUser || !socket) return;
    setMessages([]);
    setConvoId(null);
    fetchMessage().then(()=>{
      scrollToBottom();
    })
  }, [selectedUser, socket]);

  useEffect(() => {
    if (!socket || !convoId) return;

    socket.emit("joinRoom", convoId);

    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);

    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [socket, convoId]);

  const handleSetMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const sentMessage = await sendMessage({
        text: newMessage,
        id: selectedUser._id,
      });
      console.log(sentMessage.result)
      socket.emit("sendMessage", {
        convoId,
        message: sentMessage.result,
      });

      setMessages((prev) => [...prev, sentMessage.result]);
      setNewMessage("");
    } catch (err) {
      alert(err.message);
    }
  };

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Select a user to start chatting
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b font-semibold">
        Chat with {selectedUser.name}
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col"
      onScroll={handleScroll}>
        {messages.map((message) => {
          const isCurrentUser = message.senderId !== selectedUser._id;

          return (
            <div
              key={message._id}
              className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
            >
              <div className="flex flex-col max-w-xs">
                <div
                  className={`px-4 py-2 rounded-lg break-words ${
                    isCurrentUser
                      ? "bg-blue-500 text-white rounded-br-none"
                      : "bg-gray-200 text-gray-800 rounded-bl-none"
                  }`}
                >
                  {message.text}
                </div>

                <span
                  className={`mt-1 text-xs ${
                    isCurrentUser
                      ? "text-right text-gray-300"
                      : "text-left text-gray-400"
                  }`}
                >
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
                
            </div>
          );
        })}
        <div ref={messageEndRef}/>
      </div>

      <footer className="p-4 border-t">
        <form onSubmit={handleSetMessage} className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message"
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Send
          </button>
        </form>
      </footer>
    </div>
  );
}

export default MessageWindows;
