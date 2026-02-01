import { io } from "socket.io-client";
import UsersList from "../components/UsersList";
import { useEffect, useState, useRef } from "react";
import MessageWindows from "../components/MessageWindows";
import { useAuth } from "../hooks/useAuth.js";
import { useUser } from "../context/useUserContext.jsx";
import { useNavigate } from "react-router-dom";
function Chat() {
  const [usersList, setUsersList] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const { getAllUsers } = useAuth();
  const { user, loading } = useUser();
  const navigate = useNavigate()
  const socketRef = useRef();
  let userId = user?._id
  
  useEffect(() => {
    if (!user) return;
    
    const getUsers = async () => {
      const result = await getAllUsers();
      if (result?.success) setUsersList(result.result);
    };
    getUsers();
 
  }, [user]);

  useEffect(() => {
    if (loading || !user?._id) return;

 
  socketRef.current = io("http://localhost:8000", {
    withCredentials: true,
    query:{
      userId: userId
    }
  });

  const heartbeat = setInterval(() => {
      socketRef.current.emit('heartbeat')
  }, 3000);

  socketRef.current.on('update-online-users',(userIds)=>{
    setOnlineUsers(new Set(userIds.map((id)=>id.toString())))
  })


  return () => {
    clearInterval(heartbeat)
    socketRef.current.disconnect();
  };
}, [user]);

  


  if (loading) return <div>Loading...</div>;
  if (!user) return <div>You must log in</div>;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <aside className="w-64 flex-shrink-0 bg-white shadow-sm z-10 flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Users</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {usersList.map((u) => (
            <div onClick={() => setSelectedUser(u)} key={u._id}>
              <UsersList user={u} online={ u._id !== user._id && onlineUsers.has(u._id.toString())} />
            </div>
          ))}
        </div>
        <div className="p-4 bg-gray-50 text-xs text-gray-400 text-center">
          Users Found
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0 bg-white">
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-6">
          <h2 className="text-lg font-bold text-gray-800">Chat Room</h2>

          <button
            onClick={() => navigate('/profile')}
            className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700"
          >
            Edit Profile
          </button>
        </header>
        <MessageWindows selectedUser={selectedUser} socket={socketRef.current} />
      </main>
    </div>
  );
}

export default Chat;
