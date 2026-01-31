function UsersList({ user, online }) {
  return (
    <div className="flex items-center p-4 hover:bg-gray-50 cursor-pointer transition-colors">
      
      <div className="relative w-10 h-10">
        
        {user.profilePic ? (
          <img
            src={user.profilePic}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {user.name?.[0]?.toUpperCase()}
          </div>
        )}

        {online && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
        )}
      </div>

      <div className="ml-3">
        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
        <p className="text-xs text-gray-500">@{user.username}</p>
      </div>
    </div>
  );
}

export default UsersList;
