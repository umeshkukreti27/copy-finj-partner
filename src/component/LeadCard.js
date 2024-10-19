import * as React from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {Card} from 'react-native-paper';

const LeadCard = ({lead}) => {
  // Function to handle dialing the phone number
  const handleCall = () => {
    // Ensure the mobile number is valid before attempting to dial
    const phoneNumber = lead.mobile; // Replace with the correct field name from your lead object
    if (phoneNumber) {
      // The `tel:` scheme is used to open the dialer
      Linking.openURL(`tel:${phoneNumber}`).catch(err =>
        console.error('Failed to open dialer', err),
      );
    } else {
      console.log('No phone number available');
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.leadName}>Name: {lead.fname}</Text>
        </View>
        <View style={styles.detailsRow}>
          <View style={styles.infoSection}>
            <View style={styles.row}>
              <Image
                source={require('./../assets/rsIcon.png')}
                style={{
                  width: 14,
                  height: 14,
                }}
              />
              <Text style={styles.infoText}>{lead?.loanAmount}</Text>
            </View>
            <Text style={styles.sourceText}>Source: {lead?.source}</Text>
            <Text style={styles.sourceText}>Status: {lead?.status}</Text>

            <View style={styles.row}>
              <Image
                source={require('./../assets/calendar.png')}
                style={{
                  width: 14,
                  height: 14,
                }}
              />
              <Text style={styles.infoText}>
                {lead?.createdAt ? lead?.createdAt?.split('T')[0] : '-'}
              </Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleCall}>
            <Image
              source={require('./../assets/callIcon.png')}
              style={{
                width: 40,
                height: 40,
                borderRadius: 30,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 8,
    // margin: 16,
    marginBottom: 16,
    // elevation: 4,
    // backgroundColor: '#f4e6f5',
  },
  container: {
    flexDirection: 'column',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leadName: {
    fontSize: 14,
    color: 'black',
    textTransform: 'capitalize',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  infoSection: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    marginLeft: 8,
    color: 'black',
  },
  sourceText: {
    fontSize: 14,
    marginBottom: 8,
    color: 'black',
  },
});

export default LeadCard;
