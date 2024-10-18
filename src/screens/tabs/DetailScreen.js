import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import instance from '../../interceptor/interceptor'; // Make sure this interceptor is set up correctly
import { END_POINTS } from '../../constant/url';

export default function DetailScreen({ route }) {
    const [data,setdata]=useState(null)
  const { item, vehicleType } = route.params; // Destructure both item and vehicleType
  console.log("Accept::>>",`/get-leads?vehicleType=${vehicleType}&status=${item.title}`)
  // Use Effect for API call
  useEffect(() => {
    Apicall();
  }, []); // Only run on mount

  // API Call Function
  const Apicall = async () => {
    try {
      const response = await instance.get(`/get-leads?vehicleType=${vehicleType}&status=${item.title}`);
      console.log("API Response:", response?.data?.data); // Log the response data
      setdata(response?.data?.data)
    } catch (e) {
      console.error("API Call Error:", e); // Better error logging
    }
  };

  console.log("Route Params:", route.params); // Log to check the values

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.details}>Count: {item.count}</Text>
      <Text style={styles.details}>Vehicle Type: {vehicleType}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  details: {
    fontSize: 18,
    marginBottom: 5,
  },
});
