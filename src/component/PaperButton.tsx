import {
  StyleProp,
  StyleSheet,
  TextInputIOSProps,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {Button} from 'react-native-paper';
import colors from './colors';
import Layout from './Layout';

type buttonProps = {
  variant: 'primary' | 'floating' | 'secondary' | 'outlined';
  label?: string;
  onPress: () => void;
  color?: string; //background color of button
  mode?: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal';
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textColor?: string;
  loading?: boolean;
  disabled?: boolean;
};
const PaperButton = ({
  variant,
  icon,
  onPress,
  mode,
  label,
  color,
  style,
  loading,
  textColor,
  disabled,
}: buttonProps) => {
  const PrimaryButton = () => (
    <View>
      <Button
        textColor={textColor}
        loading={loading}
        icon={() => icon}
        mode={mode}
        onPress={() => onPress()}
        contentStyle={[buttonStyles.primaryButton, style]}
        style={{backgroundColor: color, borderRadius: 8}}
        disabled={disabled}>
        {label}
      </Button>
    </View>
  );
  const OutLinedButton = () => (
    <Button
      textColor={textColor}
      icon={() => icon}
      mode="outlined"
      onPress={() => onPress()}
      contentStyle={[buttonStyles.outlinedButton, style]}
      style={{
        backgroundColor: color,
        borderColor: colors.commonColor.blue,
        borderRadius: 8,
      }}
      disabled={disabled}>
      {label}
    </Button>
  );

  const FloatingButton = () => (
    <Button
      icon={() => icon}
      mode={mode}
      onPress={() => onPress}
      style={[buttonStyles.floatingButton, {style, backgroundColor: color}]}
      disabled={disabled}>
      {label}
    </Button>
  );

  const Secondary = () => (
    <Button
      icon={() => icon}
      mode={mode}
      onPress={() => onPress}
      style={[buttonStyles.secondaryButton, {backgroundColor: color}]}
      disabled={disabled}>
      {label}
    </Button>
  );

  function getButtonVariant() {
    switch (variant) {
      case 'primary':
        return <PrimaryButton />;
      case 'floating':
        return <FloatingButton />;
      case 'secondary':
        return <Secondary />;
      case 'outlined':
        return <OutLinedButton />;

      default:
        return <PrimaryButton />;
    }
  }
  return getButtonVariant();
};
const buttonStyles = StyleSheet.create({
  floatingButton: {
    width: 50,
    height: 50,
    // borderWidth: 2,
    borderRadius: 50,
  },
  secondaryButton: {},
  primaryButton: {
    borderRadius: Layout.baseSize / 2,
    padding: Layout.baseSize / 2,
    // marginHorizontal: Layout.baseSize,
  },

  outlinedButton: {
    padding: 2,
  },
});
export default PaperButton;
