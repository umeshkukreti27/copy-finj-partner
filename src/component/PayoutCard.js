import * as React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Card, Avatar } from 'react-native-paper';
import { useRoute } from '@react-navigation/native'; // Import useRoute

const BankCard = () => {
  const route = useRoute(); // Get route object
  const { payoutData } = route.params || {}; // Destructure payoutData from params, provide default empty object
  console.log("API Response::>>>>>>>>", payoutData);

  // Check if payoutData is empty or missing required fields
  const isDataEmpty = !payoutData || !payoutData.amount || !payoutData.payoutPercentage || !payoutData.bankName;

  return (
    <Card style={styles.card}>
      <View style={styles.container}>
        {isDataEmpty ? ( // Conditional rendering based on data availability
          <Text style={styles.emptyStateText}>No payout information available.</Text>
        ) : (
          <>
            <View style={styles.row}>
              <View style={styles.amountSection}>
                <Text style={styles.label}>Amount</Text>
                <Text style={styles.value}>₹ {payoutData.amount}</Text> {/* Render the amount */}
              </View>
              <View style={styles.payoutSection}>
                <Text style={styles.label}>Payout %</Text>
                <Text style={styles.value}>{payoutData.payoutPercentage}%</Text> {/* Render the payout percentage */}
              </View>
            </View>
            <View style={styles.separator} />
            <View style={styles.bankInfoSection}>
              <Avatar.Image size={24} source={require('./../assets/user.png')} />
              <Text style={styles.bankName}>{payoutData.bankName}</Text> {/* Render the bank name */}
            </View>
          </>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    margin: 16,
    elevation: 4,
  },
  container: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  amountSection: {
    flex: 1,
  },
  payoutSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  label: {
    fontSize: 14,
    color: 'gray',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  bankInfoSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankName: {
    marginLeft: 8,
    fontSize: 16,
  },
  emptyStateText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'red',
    padding: 16,
  },
});

export default BankCard;
