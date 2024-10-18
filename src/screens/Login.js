import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import MainLayout from '../component/MainLayout';
import {TextInput} from 'react-native-paper';

const Login = () => {
  console.log('login called');
  const [mobileNumber, setMobileNumber] = useState('');
  const [isChecked, setIsChecked] = useState(false);

  const handleConfirm = () => {
    if (isChecked) {
      // Handle confirmation logic
      alert(`Mobile Number: ${mobileNumber}`);
    } else {
      alert('Please accept the terms and conditions');
    }
  };
  return (
    <MainLayout>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Image
            source={{
              uri: 'https://assets.tractorjunction.com/finj/frontend/brandlogos/finj-logo.svg',
            }} // Replace with your logo URL
            style={styles.logo}
          />
        </View>

        <View
          style={{
            flex: 0.4,
            width: '100%',
            justifyContent: 'flex-end',
          }}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter mobile number</Text>
            <TextInput
              placeholder="Mobile Number"
              style={{
                backgroundColor: 'white',
                borderColor: 'black',
                height: 45,
              }}
              keyboardType="phone-pad"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              underlineColor="transparent"
              mode="outlined"
              // activeUnderlineColor="transparent"
              outlineColor="black" // Border color in unfocused state
              activeOutlineColor="black" // Border color in focused state
            />
          </View>

          {/* Confirm Button */}
          <TouchableOpacity style={styles.button} onPress={handleConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>

          {/* Terms & Conditions */}
          <View style={styles.checkboxContainer}>
            {/* <CheckBox value={isChecked} onValueChange={setIsChecked} /> */}
            <Text style={styles.termsText}>
              By continuing, I agree to Ambak's{' '}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://yourterms-url.com')}>
                Terms & Conditions
              </Text>
              ,{' '}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://yourterms-url.com')}>
                Terms of Use
              </Text>{' '}
              and{' '}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://yourprivacy-url.com')}>
                Privacy Policy
              </Text>
              .
            </Text>
          </View>
        </View>
      </View>
    </MainLayout>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.4,
    width: '100%',
    marginTop: 40,
  },
  logo: {
    width: 150,
    height: 75,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  inputContainer: {
    width: '100%',
    flex: 0.6,
    justifyContent: 'flex-end',
  },
  label: {
    fontSize: 16,
    fontWeight: '600', // Semi-bold
    color: 'black',
    marginBottom: 8,
  },

  button: {
    backgroundColor: '#1855b8',
    width: '100%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  termsText: {
    marginLeft: 10,
    fontSize: 14,
    flexWrap: 'wrap',
  },
  link: {
    color: '#6A5ACD',
    textDecorationLine: 'underline',
  },
});
