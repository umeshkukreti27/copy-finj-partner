import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {TextInput, TextInputProps} from 'react-native-paper';
import {OtpInput} from 'react-native-otp-entry';
import colors from './colors';
type OTPInputProps = TextInputProps & {
  // value: string;
  onChangeText: (text: string) => void;
  numberOfDigits: number;
};
const OTPInput = ({
  onChangeText,
  numberOfDigits,
  ...TextInputProps
}: OTPInputProps) => {
  // console.log(TextInputProps, 'hfhhfhh');
  return (
    <View style={styles.container}>
      <OtpInput
        numberOfDigits={numberOfDigits}
        onTextChange={text => onChangeText(text)}
        focusColor={colors.commonColor.commonBlack}
        focusStickBlinkingDuration={400}
        theme={{
          pinCodeContainerStyle: {
            backgroundColor: colors.commonColor.secondaryBackground,
            width: 40,
            height: 40,
            borderRadius: 12,
            gap: 6,
          },
        }}
      />
    </View>
  );
};

export default OTPInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  outlineStyle: {
    borderRadius: 10,
    borderColor: colors.commonColor.grey,
    borderWidth: 1,
  },
  input: {
    backgroundColor: colors.commonColor.secondaryBackground,
    borderRadius: 10,
    height: 48,
    color: colors.commonColor.labelColor,
    width: 48,
  },
});
