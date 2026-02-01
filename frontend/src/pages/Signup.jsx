import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
const Signup = () => {
    const [data, setData] = useState({
      name:'',
      username:'',
      password:''
    })
    const navigate = useNavigate()
    const {signUp} = useAuth();
    const handleSignUp = async(e) =>{
      e.preventDefault();
      try{
        const res = await signUp(data)
        alert('Account Registered')
      }catch(err){
        alert(err)
      }
    }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Create Account
        </h2>
        
        <form className="space-y-4" onSubmit={handleSignUp}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              onChange={(e)=>setData(prev=>({
                ...prev,
                name:e.target.value
              }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input 
              type="text" 
              placeholder="johndoe123"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              onChange={(e)=>setData(prev=>({
                ...prev,
                username:e.target.value
              }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              onChange={(e)=>setData(prev=>({
                ...prev,
                password:e.target.value
              }))}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors duration-300 mt-2"
          >
            Register
          </button>
        </form>

      <p className="text-sm text-gray-600 text-center mt-6">
        Already have an account?{" "}
        <span
          className="text-green-600 hover:underline font-medium cursor-pointer"
          onClick={() => navigate('/')}
        >
          Log In
        </span>
      </p>

      </div>
    </div>
  )
}

export default Signup;