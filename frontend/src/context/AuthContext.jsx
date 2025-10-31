import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);

  const login = (userData) => {
    localStorage.setItem('access_token', userData.access);
    if (userData.refresh) {
      localStorage.setItem('refresh_token', userData.refresh);
    }
    if (userData.user && userData.user.name) {
      localStorage.setItem('user_name', userData.user.name);
      setUserName(userData.user.name);
    }
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_name');
    setIsAuthenticated(false);
    setUserName('');
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('access_token');
    const storedUserName = localStorage.getItem('user_name');

    if (token) {
      // First, set the stored user name immediately
      if (storedUserName && storedUserName !== 'User') {
        setIsAuthenticated(true);
        setUserName(storedUserName);
      }

      // Then verify with backend
      try {
        const response = await fetch('http://localhost:8000/api/profile/', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          const name = data.name || data.first_name || 'User';
          setUserName(name);
          localStorage.setItem('user_name', name);
          setIsAuthenticated(true);
        } else {
          logout();
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        logout();
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    isAuthenticated,
    userName,
    loading,
    login,
    logout,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 