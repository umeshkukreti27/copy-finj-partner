<<<<<<< HEAD
import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {
  Card,
  Button,
  Text,
  TextInput,
  IconButton,
  Avatar,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome'; // Import FontAwesome Icons

const Dashboard = () => {
=======
import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import MainLayout from '../component/MainLayout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PaperButton from '../component/PaperButton';
import {AuthContext} from '../store/auth';

import colors from '../component/colors';
import {useNavigation} from '@react-navigation/native';

const Dashboard = () => {
  const {isLoggedIn, loading, logout} = useContext(AuthContext);

  const navigation = useNavigation();
>>>>>>> d8e090304a1b38ac919ede1fbd0107775b8d5617
  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <Card style={styles.headerCard}>
        <Card.Content style={styles.header}>
          <IconButton icon="menu" size={30} onPress={() => {}} />
          <Avatar.Text size={40} label="H" />
          <Text style={styles.greeting}>Hello!</Text>
        </Card.Content>
      </Card>

      {/* Calculator Section */}
      <ScrollView horizontal contentContainerStyle={styles.calculatorSection}>
        <Card style={styles.calculatorCard}>
          <Card.Content>
            <Icon name="calculator" size={25} color="#6b52ae" />
            <Text style={styles.calculatorText}>EMI Calculator</Text>
          </Card.Content>
        </Card>

        <Card style={styles.calculatorCard}>
          <Card.Content>
            <Icon name="percent" size={25} color="#6b52ae" />
            <Text style={styles.calculatorText}>Offer Calculator</Text>
          </Card.Content>
        </Card>

        <Card style={styles.calculatorCard}>
          <Card.Content>
            <Icon name="money" size={25} color="#6b52ae" />
            <Text style={styles.calculatorText}>Payout Calculator</Text>
          </Card.Content>
        </Card>
      </ScrollView>

      {/* KYC and Promotion Section */}
      <Card style={styles.promotionCard}>
        <Card.Content>
          <Text style={styles.warningText}>
            <Icon name="exclamation-circle" size={20} color="red" /> KYC
            Pending!
          </Text>
          <Button onPress={() => {}} color="blue">
            Complete now
          </Button>
        </Card.Content>
      </Card>

      {/* Credit Check Section */}
      <Card style={styles.creditCheckCard}>
        <Card.Content>
          <Text style={styles.creditCheckText}>
            Free Credit Check in a Few Clicks
          </Text>
          <Text>Instantly view credit reports at no cost</Text>
          <TextInput
            mode="outlined"
            placeholder="Enter PAN Number"
            style={styles.input}
            left={<TextInput.Icon name="account-card-details" />}
          />
          <Button
            mode="contained"
            onPress={() => {}}
            style={styles.checkNowButton}>
            Check Now
          </Button>
        </Card.Content>
      </Card>

      {/* Earnings Section */}
      <Card style={styles.earningsCard}>
        <Card.Content>
          <Text style={styles.earningsTitle}>Boost your Earnings</Text>
          <Text>Disburse your cases to get payouts on-time, every-time.</Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    paddingBottom: 100,
  },
  headerCard: {
    marginBottom: 16,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    marginLeft: 16,
    fontSize: 24,
    fontWeight: 'bold',
  },
  calculatorSection: {
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  calculatorCard: {
    width: 120,
    marginRight: 10,
    paddingVertical: 20,
    alignItems: 'center',
    elevation: 4,
  },
  calculatorText: {
    marginTop: 8,
    color: '#6b52ae',
    textAlign: 'center',
  },
  promotionCard: {
    backgroundColor: '#ffefd5',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  warningText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  creditCheckCard: {
    backgroundColor: '#f0f4ff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },
  creditCheckText: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    marginVertical: 10,
  },
  checkNowButton: {
    marginTop: 10,
    backgroundColor: 'green',
  },
  earningsCard: {
    backgroundColor: '#fff0f6',
    padding: 16,
    borderRadius: 10,
    marginBottom: 100,
  },
  earningsTitle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default Dashboard;
