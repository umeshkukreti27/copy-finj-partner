import React, {createContext, useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create a context for authentication
export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check AsyncStorage for login token
  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('user-data');
      console.log(token, 'hehe');
      if (token) {
        setIsLoggedIn(true); // User is logged in
      } else {
        setIsLoggedIn(false); // User is not logged in
      }
    } catch (error) {
      console.error('Error fetching token: ', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const login = async token => {
    try {
      await AsyncStorage.setItem('user-data', JSON.stringify(token));
      console.log(token, ' hdhdhhdh');
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error saving token: ', error);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user-data');
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error removing token: ', error);
    }
  };

  return (
    <AuthContext.Provider value={{isLoggedIn, login, logout, loading}}>
      {children}
    </AuthContext.Provider>
  );
};
