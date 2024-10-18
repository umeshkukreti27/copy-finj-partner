import * as React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {Card, Avatar} from 'react-native-paper';

const BankCard = () => {
  return (
    <Card style={styles.card}>
      <View style={styles.container}>
        <View style={styles.row}>
          <View style={styles.amountSection}>
            <Text style={styles.label}>Amount</Text>
            <Text style={styles.value}>₹ 720</Text>
          </View>
          <View style={styles.payoutSection}>
            <Text style={styles.label}>Payout %</Text>
            <Text style={styles.value}>1.600%</Text>
          </View>
        </View>
        <View style={styles.separator} />
        <View style={styles.bankInfoSection}>
          <Avatar.Image size={24} source={require('./../assets/user.png')} />
          <Text style={styles.bankName}>Deutsche Bank</Text>
        </View>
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
});

export default BankCard;
