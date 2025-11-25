// import { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(localStorage.getItem("access") || null);

//   useEffect(() => {
//     if (token) {
//       const username = localStorage.getItem("username");
//       setUser({ username });
//     }
//   }, [token]);

//   const login = (username, accessToken, refreshToken) => {
//     localStorage.setItem("access", accessToken);
//     localStorage.setItem("refresh", refreshToken);
//     localStorage.setItem("username", username);
//     setUser({ username });
//     setToken(accessToken);
//   };

//   const logout = () => {
//     localStorage.removeItem("access");
//     localStorage.removeItem("refresh");
//     localStorage.removeItem("username");
//     setUser(null);
//     setToken(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useState, useEffect } from "react";
import { getUsername, getAccessToken } from "../lib/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(getAccessToken() || null);

  useEffect(() => {
    if (token) {
      const username = getUsername();
      setUser({ username });
    } else {
      setUser(null);
    }
  }, [token]);

  const login = (username, accessToken, refreshToken) => {
    localStorage.setItem("access", accessToken);
    localStorage.setItem("refresh", refreshToken);
    localStorage.setItem("username", username);
    setUser({ username });
    setToken(accessToken);
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("username");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
