import {Text, View, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';  // Import useNavigation

export default function Tractor() {
  const navigation = useNavigation();  // Initialize navigation

  const data = [
    {title: 'Follow Ups', count: 0, colors: ['#6dd5ed', '#2193b0']},
    {title: 'New Leads', count: 2, colors: ['#ffafbd', '#ffc3a0']},
    {title: 'Logged In', count: 0, colors: ['#89f7fe', '#66a6ff']},
    {title: 'Sanctioned', count: 0, colors: ['#ff9a9e', '#fad0c4']},
    {title: 'Disbursed', count: 0, colors: ['#a1c4fd', '#c2e9fb']},
    {title: 'Lost', count: 0, colors: ['#fbc2eb', '#a6c1ee']},
  ];
  
  const vehicleType= Tractor

  return (
    <FlatList
      data={data}
      style={{marginTop: 15}}
      keyExtractor={item => `tractor-${item.title}`}
      renderItem={({item}) => (
        <TouchableOpacity
          onPress={() => navigation.navigate('DetailScreen', { item })}  // Navigate to DetailScreen with item data
        >{console.log("Ankurfajlbhrbeever",item)}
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
