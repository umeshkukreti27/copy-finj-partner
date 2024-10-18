import * as React from 'react';
import {View, StyleSheet, Text, Image, TouchableOpacity} from 'react-native';
import {Card, Button} from 'react-native-paper';
// import MaterialIcons from '@react-native-vector-icons/material-icons';

const LeadCard = () => {
  return (
    <Card style={styles.card}>
      <View style={styles.container}>
        <View style={{alignItems: 'flex-end'}}>
          <Text
            style={{
              backgroundColor: 'pink',
              paddingHorizontal: 5,
              paddingVertical: 7,
              borderRadius: 10,
              maxWidth: 120,
              textAlign: 'center',
              fontSize: 14,
              marginLeft: 8,
              color: 'black',
            }}>
            Self fulfilled
          </Text>
        </View>
        <View style={styles.headerRow}>
          <Text style={styles.leadName}>Anjali Yadav (ID - 5297)</Text>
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
              <Text style={styles.infoText}>HL</Text>
            </View>
            <Text style={styles.sourceText}>Source: umesh chandra kukreti</Text>
            <View style={styles.row}>
              {/*------------------ <Text>followup Icon here</Text>---------------------------------- */}
              <Image
                source={require('./../assets/calendar.png')}
                style={{
                  width: 14,
                  height: 14,
                }}
              />
              <Text style={styles.infoText}>No Follow-up</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Image
              source={require('./../assets/callIcon.png')}
              style={{
                width: 40,
                height: 40,
                borderRadius: 30,
              }}
            />
          </TouchableOpacity>
          {/*------------------ <Text>followup Icon here</Text>---------------------------------- */}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leadName: {
    fontSize: 14,
    color: 'black',
  },
  tagButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 20,
    fontSize: 12,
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
  callButton: {
    backgroundColor: '#4CAF50', // Change to preferred color for call button
    borderRadius: 25,
    alignSelf: 'center',
  },
});

export default LeadCard;
