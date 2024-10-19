import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import instance from '../../interceptor/interceptor'; // Ensure this interceptor is set up correctly
import LeadCard from '../../component/LeadCard';
import {useNavigation} from '@react-navigation/native';
import MainLayout from '../../component/MainLayout';
export default function DetailScreen({route}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true); // State for loading
  const {item, vehicleType} = route?.params ?? {}; // Destructure both item and vehicleType
  const navigation = useNavigation();

  // Use Effect for API call
  useEffect(() => {
    Apicall();
  }, []); // Only run on mount

  // API Call Function
  const Apicall = async () => {
    try {
      const response = await instance.get(
        `/get-leads?vehicleType=${vehicleType ?? ''}&status=${
          item?.title ?? ''
        }`,
      );
      // console.log("API Response:", response?.data?.data); // Log the response data
      setData(response?.data?.data || []); // Set to an empty array if no data
    } catch (e) {
      console.error('API Call Error:', e); // Better error logging
    } finally {
      setLoading(false); // Set loading to false after API call
    }
  };

  console.log('Route Params:', route.params); // Log to check the values

  // Render function for FlatList
  const renderItem = ({item}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Details', {leadId: item._id})} // Navigate to the detail screen
    >
      <LeadCard lead={item} />
    </TouchableOpacity>
  );

  return (
    <MainLayout>
      <View style={styles.container}>
        {loading ? ( // Show loading indicator if loading is true
          <ActivityIndicator
            size="large"
            color="#0000ff"
            style={styles.loader}
          />
        ) : data.length === 0 ? ( // Check if data is empty
          <Text style={styles.emptyStateText}>
            No leads available at the moment.
          </Text>
        ) : (
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()} // Unique key for each item
            contentContainerStyle={styles.listContent} // Optional: For padding
          />
        )}
      </View>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 18,
    textAlign: 'center',
    color: 'gray',
    marginTop: 50, // Optional: Adjust as necessary
  },
  listContent: {
    paddingBottom: 20, // Optional: Add padding to the bottom of the list
  },
});
