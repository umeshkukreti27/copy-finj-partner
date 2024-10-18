import {StyleSheet, View, Text} from 'react-native';
import React from 'react';
import {TextInput, TextInputProps} from 'react-native-paper';
import colors from './colors';

type PaperInputProps = TextInputProps & {
  value?: string;
  label?: string;
  onChangeText?: (text: string) => void;
  errMessage?: string;
  error?: boolean;
};

const PaperInput: React.FC<PaperInputProps> = ({
  label = '',
  value = '',
  onChangeText = () => {},
  errMessage,
  error,
  ...TextInputProps
}) => {
  // console.log('errMessage', error);
  return (
    <View style={styles.container}>
      <TextInput
        label={label}
        value={value}
        mode="outlined"
        onChangeText={val => onChangeText(val)}
        outlineColor={colors.commonColor.grey}
        style={styles.input}
        outlineStyle={error ? styles.errOutlineStyle : styles.outlineStyle}
        theme={{
          colors: {
            primary: colors.commonColor.labelColor,
            background: colors.commonColor.secondaryBackground,
          },
        }}
        {...TextInputProps}
      />
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errMessage}</Text>
        </View>
      )}
    </View>
  );
};

export default PaperInput;

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
  },
  input: {
    backgroundColor: '#ffff',
    borderRadius: 10,
    height: 48,
    color: colors.commonColor.labelColor,
    fontSize: 14,
  },
  errOutlineStyle: {
    borderRadius: 10,
    borderColor: colors.commonColor.red,
    borderWidth: 1,
  },
  outlineStyle: {
    borderRadius: 10,
    borderColor: colors.commonColor.grey,
    borderWidth: 1,
  },
  errorContainer: {
    marginHorizontal: 4,
  },
  errorText: {
    color: 'red',
    fontSize: 10,
  },
});
