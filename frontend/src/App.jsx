import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { useUser } from './context/useUserContext'
function App() {
  const navigate = useNavigate()
  const {signIn} = useAuth();
  const { handleGetMe } = useUser();
  const [data, setData] = useState({
    username: '',
    password: ''
  })
  const handleLogin = async(e) =>{
    e.preventDefault();
    try{
       const result = await signIn(data)
       if(result){
        if(result.success === true){
          await handleGetMe();
          alert("Login Successful")
          navigate("/chat")
        }
       }
    }catch(err){
      alert(err)
    }
   
  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Login
        </h2>
        
        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input 
              type="text" 
              placeholder="johndoe123"
              value={data.username}
              onChange={(e) =>setData(prev=> ({
                ...prev,
                  username: e.target.value
              }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
             onChange={(e)=>setData(prev=>({
              ...prev,
              password: e.target.value
             }))}
            />
          </div>
             <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors duration-300 mt-2"
          >
            Log In
          </button>
          
        </form>
        
        <p className="text-sm text-gray-600 text-center mt-6">
          Don't have an account?{" "}
          <button  className="text-blue-600 hover:underline font-medium"
          onClick={()=>navigate('/sign-up')}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  )
}

export default App