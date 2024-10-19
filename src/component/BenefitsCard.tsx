import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {VerfiedIcon} from './icon';

const BenefitsCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Benefits Available</Text>
          <View style={styles.benefitItem}>
            <VerfiedIcon />
            <Text style={styles.benefitText}>Free credit checks</Text>
          </View>
          <View style={styles.benefitItem}>
            <VerfiedIcon />
            <Text style={styles.benefitText}>Exclusive loan offers</Text>
          </View>
          <View style={styles.benefitItem}>
            <VerfiedIcon />
            <Text style={styles.benefitText}>Payout tracking at each step</Text>
          </View>
        </View>
        <Image
          source={{uri: 'https://example.com/money-bag-icon.png'}} // Replace with actual image URL
          style={styles.image}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f2f2f2',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  benefitText: {
    marginLeft: 10,
    fontSize: 14,
  },
  image: {
    width: 60,
    height: 60,
    marginLeft: 20,
    alignSelf: 'flex-start',
  },
});

export default BenefitsCard;
