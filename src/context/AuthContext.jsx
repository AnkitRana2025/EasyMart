import React, { createContext, useContext, useState } from "react";


const AuthContext = createContext();


export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");

    return savedUser 
      ? JSON.parse(savedUser) 
      : null;
  });


  // Register
  const register = (userData) => {

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

  };


  // Login
  const login = (email, password) => {

    const savedUser = JSON.parse(
      localStorage.getItem("user")
    );


    if(
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ){

      localStorage.setItem(
        "currentUser",
        JSON.stringify(savedUser)
      );


      setUser(savedUser);

      return true;
    }


    return false;
  };


  // Logout
  const logout = () => {

    localStorage.removeItem(
      "currentUser"
    );

    setUser(null);

  };


  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );

};


// Custom Hook
export const useAuth = () => {
  return useContext(AuthContext);
};