import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://d55c-115-245-193-141.ngrok-free.app/api',
});

// Override timeout default for the library

instance.interceptors.request.use(
  async function (config) {
    const tempToken = await AsyncStorage.getItem('temp-token');
    const userData = await AsyncStorage.getItem('user-data');

    console.log(tempToken, userData);

    if (userData) {
      let userToken = JSON.parse(userData)?.userToken;

      config.headers['Authorization'] = userToken;
    } else if (tempToken) {
      config.headers['Authorization'] = JSON.parse(tempToken);
    }

    console.log(config.headers);

    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
);

// Add a response interceptor
instance.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    if (error.response) {
      // Return error response if available
      throw new Error(
        error.response.data.message ||
          'An error occurred during authentication',
      );
    } else if (error.request) {
      // Handle no response error
      throw new Error('No response received from the server');
    } else {
      // Other unexpected errors
      throw new Error(error.message || 'Unexpected error occurred');
    }
  },
);

export default instance;
