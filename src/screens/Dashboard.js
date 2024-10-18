import React, {useContext} from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Card, Text} from 'react-native-paper';
import {navigationRef} from '../navigation/navigationRef';
import PaperButton from '../component/PaperButton';
import colors from '../component/colors';
import {AuthContext} from '../store/auth';

const Dashboard = () => {
  const {logout, userData} = useContext(AuthContext);
  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <Card style={styles.headerCard}>
        <Card.Content style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello!</Text>
            <Text style={styles.greeting}>{userData?.name ?? ''}</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Calculator Section */}
      <TouchableOpacity
        style={styles.cardLayout}
        onPressIn={() => {
          navigationRef.navigate('Payout');
        }}>
        <Image
          source={require('../assets/1176289.png')}
          style={{height: 30, width: 50}}
          resizeMode="contain"
        />
        <Text style={styles.textStyle}>Payout Calculator</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cardLayout}
        onPressIn={() => {
          navigationRef.navigate('UserProfile');
        }}>
        <Image
          source={require('../assets/4667072.png')}
          style={{height: 30, width: 50}}
          resizeMode="contain"
        />
        <Text style={styles.textStyle}>KYC Pending</Text>
      </TouchableOpacity>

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
      <View style={{padding: 8}}>
        <PaperButton
          onPress={() => navigationRef.navigate('UserDetail')}
          variant="primary"
          color={colors.commonColor.primaryBackground}
          label="Submit"
          textColor={colors.commonColor.secondaryBackground}
        />
      </View>
      {/* Earnings Section */}
      <Card style={styles.earningsCard}>
        <Card.Content>
          <Text style={styles.earningsTitle}>Boost your Earnings</Text>
          <Text>Disburse your cases to get payouts on-time, every-time.</Text>
        </Card.Content>
      </Card>
      <TouchableOpacity
        style={styles.cardLayout}
        onPressIn={() => {
          navigationRef.navigate('Details');
        }}>
        <Image
          source={require('../assets/4667072.png')}
          style={{height: 30, width: 50}}
          resizeMode="contain"
        />
        <Text style={styles.textStyle}>My Leads</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cardLayout}
        onPressIn={() => {
          logout();
        }}>
        <Image
          source={require('../assets/4667072.png')}
          style={{height: 30, width: 50}}
          resizeMode="contain"
        />
        <Text style={styles.textStyle}>Logout</Text>
      </TouchableOpacity>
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
  cardLayout: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: '#f2f2f2',
    borderRadius: 10,
    marginBottom: 20,
  },
  textStyle: {
    fontSize: 18,
    fontWeight: 800,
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
    flex: 1,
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
