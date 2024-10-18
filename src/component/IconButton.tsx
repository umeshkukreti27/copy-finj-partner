import {StyleProp, TouchableOpacity, ViewStyle} from 'react-native';
import React, {ReactNode} from 'react';

const IconButton = ({
  children,
  onPress,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) => {
  return (
    <TouchableOpacity style={style} onPressIn={onPress}>
      {children}
    </TouchableOpacity>
  );
};

export default IconButton;
