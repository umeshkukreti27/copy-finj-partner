import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {RadioButton} from 'react-native-paper';
import colors from './colors';
import Layout from './Layout';
type PaperRadioButtonsProps = {
  firstValue: string;
  secondValue: string;
  heading?: string;
  onPress: (val?: any) => void;
  checked: string;
  disable?: boolean;
};
const PaperRadioButtons = ({
  firstValue,
  heading,
  secondValue,
  onPress,
  checked,
  disable,
}: PaperRadioButtonsProps) => {
  return (
    <View style={styles.container}>
      {!!heading && <Text style={styles.heading}>{heading}</Text>}
      <View style={styles.radioContainer}>
        <View style={styles.radio}>
          <RadioButton
            value={firstValue}
            status={checked === firstValue ? 'checked' : 'unchecked'}
            onPress={() => onPress(firstValue)}
            color={colors.commonColor.commonPrimary}
            disabled={disable}
          />
          <Text style={styles.text}>{firstValue}</Text>
        </View>
        <View style={styles.radio}>
          <RadioButton
            value={secondValue}
            status={checked === secondValue ? 'checked' : 'unchecked'}
            onPress={() => onPress(secondValue)}
            color={colors.commonColor.commonPrimary}
            disabled={disable}
          />
          <Text style={styles.text}>{secondValue}</Text>
        </View>
      </View>
    </View>
  );
};

export default PaperRadioButtons;

const styles = StyleSheet.create({
  radioContainer: {
    flexDirection: 'row',
    gap: Layout.baseSize,
    alignSelf: 'flex-start',
    left: -Layout.baseSize / 4,
    marginTop: Layout.baseSize / 4,
  },
  radio: {
    flexDirection: 'row',
  },
  text: {
    alignSelf: 'center',
    color: colors.commonColor.commonBlack,
  },
  heading: {
    marginLeft: Layout.baseSize / 4,
    color: colors.commonColor.commonBlack,
  },
  container: {
    marginTop: Layout.baseSize / 4,
  },
});
