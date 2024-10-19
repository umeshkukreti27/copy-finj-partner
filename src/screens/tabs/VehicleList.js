import { Text, View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import instance from '../../interceptor/interceptor';

export default function VehicleList({ vehicleType }) {
  const navigation = useNavigation(); // Initialize navigation
  console.log("vehicleType:>>>",vehicleType)
  // Initialize the data with default counts
  const [data, setData] = useState([
    { title: 'Open', count: 0, colors: ['#6dd5ed', '#2193b0'], name: 'OPEN' },
    { title: 'FI', count: 0, colors: ['#ffafbd', '#ffc3a0'], name: 'FI' },
    { title: 'LOGIN', count: 0, colors: ['#89f7fe', '#66a6ff'], name: 'LOGIN' },
    { title: 'APPROVED', count: 0, colors: ['#ff9a9e', '#fad0c4'], name: 'APPROVED' },
    { title: 'VERIFICATION PENDING', count: 0, colors: ['#a1c4fd', '#c2e9fb'], name: 'VERIFICATION PENDING' },
    { title: 'DISBURSED', count: 0, colors: ['#fbc2eb', '#a6c1ee'], name: 'DISBURSED' },
    { title: 'REJECTED', count: 0, colors: ['#fbc2eb', '#a6c1ee'], name: 'REJECTED' },
  ]);

  // Fetch the count for the specific vehicle type from the API
  const getCount = async () => {
    try {
      const response = await instance.get(`lead-count?vehicleType=${vehicleType}`);
      const responseData = response?.data?.data || []; // Assuming the API returns an array of counts
      console.log("responseData:>>>>",responseData)
      // Map through your original data and update counts based on API response
      const updatedData = data.map(item => {
        console.log("countItem:>>",responseData)
        const match = responseData.find(countItem => countItem._id === item.name.toUpperCase());
        console.log("match:>>>",match)
        return {
          ...item,
          count: match ? match.counts : 0, //
        };
      });

      setData(updatedData);
    } catch (error) {
      console.log("error:>>>>>",error);
    }
  };

  // Fetch count data when component mounts or vehicleType changes
  useEffect(() => {
    getCount();
  }, [vehicleType]);

  return (
    <FlatList
      data={data}
      style={{ marginTop: 15 }}
      keyExtractor={item => `${vehicleType}-${item.title}`}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => navigation.navigate('DetailScreen', { item, vehicleType })}
        >
          <LinearGradient colors={item.colors} style={styles.gradientCard}>
            <View style={styles.cardContent}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.count}>{item.count}</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      )}
    />
  );
}

// Styles
const styles = StyleSheet.create({
  gradientCard: {
    borderRadius: 10,
    marginVertical: 10,
    padding: 15,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    color: '#fff',
  },
  count: {
    fontSize: 18,
    color: '#fff',
  },
});
