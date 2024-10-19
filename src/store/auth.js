import React, {createContext, useState, useEffect, useContext} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import instance from '../interceptor/interceptor';

// Create a context for authentication
export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({});

  // Check AsyncStorage for login token
  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('user-data');
      console.log(token, 'hehe');
      if (token) {
        await getUserDetails();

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
      await getUserDetails();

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

  const getUserDetails = async () => {
    setLoading(true);
    try {
      const response = await instance.get('/user-data');
      console.log(response.data);
      if (response.data.success) {
        setUserData(response?.data?.data);
        setLoading(false);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{isLoggedIn, login, logout, loading, userData, getUserDetails}}>
      {children}
    </AuthContext.Provider>
  );
};
