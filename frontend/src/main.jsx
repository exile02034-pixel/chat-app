import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'

import App from './App.jsx'
import Signup from './pages/Signup.jsx'
import Chat from './pages/Chat.jsx'
import Profile from './pages/Profile.jsx'
import { AuthProvider } from './context/useUserContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path='/' element={<App />}/>
        <Route path='/sign-up' element={<Signup />}/>
        <Route path='/chat' element={<Chat />}/>
        <Route path='/profile' element={<Profile/>}/>
      </Routes> 
    </AuthProvider>
    </BrowserRouter>
   
  </StrictMode>,
)
