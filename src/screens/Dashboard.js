import React, {useContext, useRef} from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Card, Text} from 'react-native-paper';
import {navigationRef} from '../navigation/navigationRef';
import {AuthContext} from '../store/auth';
import ActionSheet, {ActionSheetRef} from 'react-native-actions-sheet';

import {Linking} from 'react-native';
import Layout from '../component/Layout';
import {BarIcon, CameraIcon, Gallery} from '../component/icon';

const Dashboard = () => {
  const {logout, userData} = useContext(AuthContext);

  const onActionSheetHandler = () => {
    actionSheetRef?.current?.show();
  };

  const handleClose = () => {
    actionSheetRef?.current?.hide();
  };
  const actionSheetRef = useRef(null);

  const shareReferralOnWhatsApp = referralCode => {
    const message = `Hey, use my referral code: ${referralCode} to sign up and enjoy benefits!`;
    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;

    Linking.openURL(whatsappUrl)
      .then(() => {
        console.log('WhatsApp opened');
      })
      .catch(err => {
        console.error('Error opening WhatsApp', err);
      });
  };

  const shareReferralViaSMS = referralCode => {
    const message = `Hey, use my referral code: ${referralCode} to sign up and enjoy benefits!`;
    const smsUrl = `sms:?body=${encodeURIComponent(message)}`;

    Linking.openURL(smsUrl)
      .then(() => {
        console.log('SMS opened');
      })
      .catch(err => {
        console.error('Error opening SMS', err);
      });
  };

  // // Usage Example
  // shareReferralViaSMS('REF12345');

  // // Usage Example
  // shareReferralOnWhatsApp('REF12345');

  // // Usage Example
  // shareReferralOnWhatsApp('REF12345');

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
      {/* <View style={{flexDirection: 'row', gap: 20}}>
        <TouchableOpacity
          style={{
            ...styles.cardLayout,
            flex: 1,
            flexDirection: 'column',
          }}
          onPressIn={() => {
            navigationRef.navigate('Payout');
          }}>
          <Image
            source={require('./../assets/rsIcon.png')}
            style={{
              width: 40,
              height: 40,
            }}
          />
          <Text>My Earning</Text>
          <Text>1,20,000</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            ...styles.cardLayout,
            flex: 1,
            flexDirection: 'column',
          }}
          onPressIn={() => {
            navigationRef.navigate('Payout');
          }}>
          <Image
            source={require('./../assets/rsIcon.png')}
            style={{
              width: 40,
              height: 40,
            }}
          />
          <Text>My Earning</Text>
          <Text>1,20,000</Text>
        </TouchableOpacity>
      </View> */}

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

      {/* Earnings Section */}

      <TouchableOpacity
        style={styles.cardLayout}
        onPressIn={() => {
          navigationRef.navigate('Details');
        }}>
        <Image
          source={require('../assets/sales-leads.png')}
          style={{height: 30, width: 50}}
          resizeMode="contain"
        />
        <Text style={styles.textStyle}>My Leads</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cardLayout}
        onPressIn={() => {
          onActionSheetHandler();
        }}>
        <Image
          source={require('../assets/refereal.png')}
          style={{height: 30, width: 50}}
          resizeMode="contain"
        />
        <Text style={styles.textStyle}>Share & Earn</Text>
      </TouchableOpacity>

      <ActionSheet
        containerStyle={styles.actionsheetContainer}
        ref={actionSheetRef}>
        <View style={styles.barIcon}>
          <BarIcon />
        </View>
        <View style={styles.uploader}>
          <TouchableOpacity onPress={shareReferralOnWhatsApp}>
            <CameraIcon />
          </TouchableOpacity>

          <TouchableOpacity onPress={shareReferralViaSMS}>
            <Gallery />
          </TouchableOpacity>
        </View>
      </ActionSheet>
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
  actionsheetContainer: {
    borderTopLeftRadius: Layout.baseSize * 2,
    borderTopRightRadius: Layout.baseSize * 2,
    paddingBottom: Layout.baseSize * 2,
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
