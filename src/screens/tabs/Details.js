import React, {useEffect, useState} from 'react';
import {View, Text, Image, ScrollView, StyleSheet} from 'react-native';
import instance from '../../interceptor/interceptor';
import MainLayout from '../../component/MainLayout';

const Details = props => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true); // Loading state
  const imageURL = 'https://1763-115-245-193-141.ngrok-free.app/';
  const handleApiCall = async () => {
    try {
      const response = await instance.get(
        `/lead-detail/${props?.route?.params?.leadId}`,
      );
      console.log('API Response:', response?.data?.data);
      setData(response?.data?.data || {}); // Set data or default to empty object
    } catch (e) {
      console.error('API Call Error:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleApiCall();
  }, []);

  // Helper function to safely handle null or undefined values
  const handleText = value =>
    value !== null && value !== undefined ? value : '';

  if (loading) {
    return (
      <MainLayout>
        <Text style={styles.loadingText}>Loading...</Text>
      </MainLayout>
    ); // Show loading text while fetching data
  }

  if (!data) {
    return (
      <MainLayout>
        <Text style={styles.loadingText}>No data available.</Text>
      </MainLayout>
    ); // Handling case where data might be null
  }

  console.log('Rendered Data:', data); // Log the data to understand its structure

  return (
    <MainLayout>
      <ScrollView style={styles.container}>
        {/* Header */}
        {/* Lead Information */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Lead Information</Text>
          <Text style={styles.item}>
            <Text style={styles.label}>First Name:</Text>{' '}
            {handleText(data?.fname)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Last Name:</Text>{' '}
            {handleText(data?.lname)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Mobile:</Text> {handleText(data?.mobile)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Source:</Text> {handleText(data?.source)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Vehicle Type:</Text>{' '}
            {handleText(data?.vehicleType)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Lead Type:</Text>{' '}
            {handleText(data?.leadType)}
          </Text>
        </View>

        {/* Partner and Lender Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Partner and Lender Details</Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Partner ID:</Text>{' '}
            {handleText(data?.partner?._id)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Lender ID:</Text>{' '}
            {handleText(data?.lender?.id ?? '_')}
          </Text>
        </View>

        {/* PAN and Aadhaar Information */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>PAN and Aadhaar Details</Text>
          <Text style={styles.item}>
            <Text style={styles.label}>PAN Number:</Text>{' '}
            {handleText(data?.pan?.number)}
          </Text>
          {data?.pan?.image && (
            <Image
              source={{uri: `${imageURL}${data?.pan?.image}`}}
              style={styles.image}
            />
          )}
          <Text style={styles.item}>
            <Text style={styles.label}>Aadhaar Number:</Text>{' '}
            {handleText(data?.aadhaar?.number)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Aadhaar Front:</Text>
          </Text>
          {data?.aadhaar?.front && (
            <Image
              source={{uri: `${imageURL}${data?.aadhaar?.front}`}}
              style={styles.image}
            />
          )}
          <Text style={styles.item}>
            <Text style={styles.label}>Aadhaar Back:</Text>
          </Text>
          {data?.aadhaar?.back && (
            <Image
              source={{uri: `${imageURL}${data?.aadhaar?.back}`}}
              style={styles.image}
            />
          )}
        </View>

        {/* Financial and Loan Information */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Loan and Financial Information</Text>
          <Text style={styles.item}>
            <Text style={styles.label}>CIBIL Score:</Text>{' '}
            {handleText(data?.cibil)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Loan Amount:</Text> ₹
            {handleText(data?.loanAmount)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Status:</Text> {handleText(data?.status)}
          </Text>
          <Text style={styles.item}>
            <Text style={styles.label}>Registration Number:</Text>{' '}
            {handleText(data?.regNo)}
          </Text>
        </View>

        {data &&
          data?.leadLogs &&
          data?.leadLogs.map((val, index) => {
            <View style={styles.card} key={index}>
              <Text style={styles.cardTitle}>
                Loan and Financial Information
              </Text>
              <Text style={styles.item}>
                <Text style={styles.label}>CIBIL Score:</Text>
              </Text>
              <Text style={styles.item}>
                <Text style={styles.label}>Loan Amount:</Text>
              </Text>
              <Text style={styles.item}>
                <Text style={styles.label}>Status:</Text>
              </Text>
              <Text style={styles.item}>
                <Text style={styles.label}>Registration Number:</Text>{' '}
                {handleText(data?.regNo)}
              </Text>
            </View>;
          })}

        {/* leadLogs */}
      </ScrollView>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingTop: 20,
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
  loadingText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
  },
});

export default Details;
