import * as React from 'react';
import {View, StyleSheet, Text, ScrollView} from 'react-native';
import {Card, Avatar} from 'react-native-paper';
import {useRoute} from '@react-navigation/native'; // Import useRoute

const BankCard = () => {
  const route = useRoute(); // Get route object
  const {payoutData} = route.params || {}; // Destructure payoutData from params, provide default empty object
  console.log('API Response::>>>>>>>>', route.params);

  // Check if payoutData is empty or missing required fields
  const isDataEmpty = !payoutData || payoutData.length === 0;

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        {isDataEmpty ? ( // Conditional rendering based on data availability
          <Text style={styles.emptyStateText}>
            No payout information available.
          </Text>
        ) : (
          payoutData.map((item, index) => {
            // Assuming each item in payoutData has a lender array and a payoutPercentage
            const lenderName = item.lender[0]?.name || 'Unknown Lender'; // Modify according to your lender object structure
            console.log('payoutPercentage:>>>', item);
            return (
              <Card key={index} style={styles.card}>
                <View style={styles.cardContainer}>
                  <View style={styles.row}>
                    <View style={styles.amountSection}>
                      <Text style={styles.label}>Amount</Text>
                      {route?.params?.loanAmount && item?.payoutPercentage && (
                        <Text style={styles.value}>
                          ₹
                          {(
                            route?.params?.loanAmount *
                            (item?.payoutPercentage / 100)
                          ).toFixed()}
                        </Text>
                      )}
                    </View>
                    <View style={styles.amountSection}>
                      <Text style={styles.label}>Bank</Text>
                      <Text style={styles.value}>
                        {item?.lender?.name ?? '_'}
                      </Text>
                    </View>
                    <View style={styles.payoutSection}>
                      <Text style={styles.label}>Payout %</Text>
                      <Text style={styles.value}>
                        {item?.payoutPercentage ?? '_'}%
                      </Text>
                    </View>
                  </View>
                  <View style={styles.separator} />
                  <View style={styles.bankInfoSection}>
                    <Avatar.Image size={24} source={{uri: item.lender.image}} />
                    {/* <Text style={styles.bankName}>{lenderName}</Text> */}
                  </View>
                </View>
              </Card>
            );
          })
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: 'white', // Optional: to match the card background
  },
  container: {
    padding: 16,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
  },
  cardContainer: {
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
