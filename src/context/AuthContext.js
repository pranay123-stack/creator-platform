import React, { createContext, useContext, useState } from 'react';
import { users } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (data) => {
    const newUser = {
      id: users.length + 1,
      username: data.username,
      displayName: data.displayName,
      email: data.email,
      password: data.password,
      avatar: `https://i.pravatar.cc/150?img=${users.length + 10}`,
      cover: "",
      bio: "",
      role: data.role || "fan",
      isVerified: false,
      subscribers: 0,
      totalEarnings: 0,
      monthlyEarnings: 0,
      pendingPayout: 0,
      subscriptionPrice: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      socialLinks: {},
      stats: { posts: 0, likes: 0, tips: 0 },
    };
    users.push(newUser);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => setCurrentUser(null);

  const loginAsAdmin = () => {
    setCurrentUser({
      id: 999,
      username: "admin",
      displayName: "Admin",
      email: "admin@platform.com",
      avatar: "https://i.pravatar.cc/150?img=60",
      role: "admin",
      isVerified: true,
    });
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout, loginAsAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
