import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 
  const { getMe } = useAuth();

  const [hasAttemptedLogin, setHasAttemptedLogin] = useState(false);

  const handleGetMe = async () => {
    try {
      const result = await getMe();
      if (result?.success) setUser(result.user);
      else setUser(null);
    } catch (err) {
      console.error('Unauthorized user'); 
      setUser(null);
    } finally {
      setLoading(false);
      setHasAttemptedLogin(true);
    }
  };

useEffect(() => {
  if (!hasAttemptedLogin) {
    handleGetMe();
  }
}, [hasAttemptedLogin]);
  return (
    <AuthContext.Provider value={{ user, loading, handleGetMe }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useUser = () => useContext(AuthContext);
