import React from 'react';
import {View, Text, FlatList, StyleSheet} from 'react-native';

// Define TypeScript interface for lender data
interface LenderData {
  id: string;
  lender: string;
  percentage: string;
}

// Dummy data for lenders and their percentage values
const lendersData: LenderData[] = [
  {id: '1', lender: 'Lender A', percentage: '5%'},
  {id: '2', lender: 'Lender B', percentage: '3.5%'},
  {id: '3', lender: 'Lender C', percentage: '6.8%'},
  {id: '4', lender: 'Lender D', percentage: '4.2%'},
  {id: '5', lender: 'Lender E', percentage: '7%'},
];

// Table component
const LendersTable: React.FC = () => {
  // Render each row for the lender and percentage data
  const renderRow = ({item}: {item: LenderData}) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.lender}</Text>
      <Text style={styles.cell}>{item.percentage}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Table Header */}
      <View style={styles.header}>
        <Text style={styles.headerCell}>Lender Name</Text>
        <Text style={styles.headerCell}>Percentage</Text>
      </View>

      {/* Table Body */}
      <FlatList
        data={lendersData}
        renderItem={renderRow}
        keyExtractor={item => item.id}
        ListEmptyComponent={() => <Text>No Data Available</Text>}
      />
    </View>
  );
};

// Styles for the table
const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#f1f1f1',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerCell: {
    flex: 1,
    padding: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#ccc',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  cell: {
    flex: 1,
    padding: 10,
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#ccc',
  },
});

export default LendersTable;
