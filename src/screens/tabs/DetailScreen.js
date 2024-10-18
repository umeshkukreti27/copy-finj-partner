import React from 'react';
import {View, Text, Image, ScrollView, StyleSheet} from 'react-native';

const LeadDetail = () => {
  // Sample data
  const leadData = {
    fname: 'Rohit',
    lname: 'Joshu',
    mobile: '9586963258',
    source: 'PARTNER',
    vehicleType: 'Truck',
    leadType: "I'll do it by myself",
    partner: '671277bb6473088ab2cd9073',
    lender: '6712096154894dcb31933031',
    pan: {
      number: '12345',
      image: 'https://example.com/images/1729265227961.jpeg', // Replace with correct URL
    },
    aadhaar: {
      number: '12345',
      front: 'https://example.com/images/1729265227963.jpeg', // Replace with correct URL
      back: 'https://example.com/images/1729265227964.jpeg', // Replace with correct URL
    },
    cibil: 12345,
    loanAmount: 123456,
    status: 'DISBURSE',
    regNo: '12345',
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Lead Details</Text>
      </View>

      {/* Lead Information */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Lead Information</Text>
        <Text style={styles.item}>
          <Text style={styles.label}>First Name:</Text> {leadData.fname}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Last Name:</Text> {leadData.lname}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Mobile:</Text> {leadData.mobile}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Source:</Text> {leadData.source}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Vehicle Type:</Text> {leadData.vehicleType}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Lead Type:</Text> {leadData.leadType}
        </Text>
      </View>

      {/* Partner and Lender Details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Partner and Lender Details</Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Partner ID:</Text> {leadData.partner}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Lender ID:</Text> {leadData.lender}
        </Text>
      </View>

      {/* PAN and Aadhaar Information */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>PAN and Aadhaar Details</Text>
        <Text style={styles.item}>
          <Text style={styles.label}>PAN Number:</Text> {leadData.pan.number}
        </Text>
        <Image source={{uri: leadData.pan.image}} style={styles.image} />
        <Text style={styles.item}>
          <Text style={styles.label}>Aadhaar Number:</Text>{' '}
          {leadData.aadhaar.number}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Aadhaar Front:</Text>
        </Text>
        <Image source={{uri: leadData.aadhaar.front}} style={styles.image} />
        <Text style={styles.item}>
          <Text style={styles.label}>Aadhaar Back:</Text>
        </Text>
        <Image source={{uri: leadData.aadhaar.back}} style={styles.image} />
      </View>

      {/* Financial and Loan Information */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Loan and Financial Information</Text>
        <Text style={styles.item}>
          <Text style={styles.label}>CIBIL Score:</Text> {leadData.cibil}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Loan Amount:</Text> ₹{leadData.loanAmount}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Status:</Text> {leadData.status}
        </Text>
        <Text style={styles.item}>
          <Text style={styles.label}>Registration Number:</Text>{' '}
          {leadData.regNo}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
    color: '#555',
    marginBottom: 6,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
  image: {
    width: '100%',
    height: 150,
    marginTop: 10,
    borderRadius: 10,
    resizeMode: 'contain',
    borderColor: '#ddd',
    borderWidth: 1,
  },
});

export default LeadDetail;
