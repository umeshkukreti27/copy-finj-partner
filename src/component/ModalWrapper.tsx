import {
  Modal,
  StyleSheet,
  View,
  TouchableWithoutFeedback,
  Text,
} from 'react-native';
import React, {ReactNode} from 'react';
import IconButton from './IconButton';
import {CrossIcon} from './icon';
import colors from './colors';
import Layout from './Layout';

interface ModalWrapperProps {
  children: ReactNode | ReactNode[];
  title?: string;
  visible: boolean;
  handleClose: () => void;
}

const ModalWrapper = ({
  children,
  visible,
  handleClose,
  title,
}: ModalWrapperProps) => {
  // Function to handle touch events outside the modal
  const handleTouchOutside = () => {
    handleClose();
  };

  return (
    <Modal
      style={styles.container}
      statusBarTranslucent={true}
      transparent={true}
      animationType="fade"
      visible={visible}
      onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={handleTouchOutside}>
        <View style={styles.overlayWrapper}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <View style={styles.iconContainer}>
                <Text style={styles.title}>{title}</Text>
                <View style={styles.crossIconContainer}>
                  <IconButton
                    style={styles.crossContainer}
                    onPress={handleClose}>
                    <CrossIcon />
                  </IconButton>
                </View>
              </View>
              <View style={{maxHeight: '80%'}}>{children}</View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ModalWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  crossContainer: {
    paddingLeft: 10,
    // backgroundColor: 'red',
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    paddingVertical: 10,
    color: colors.commonColor.commonBlack,
  },
  overlayWrapper: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#00000099',
    // alignItems: 'center',
  },
  modalContainer: {
    margin: Layout.baseSize,
    backgroundColor: colors.commonColor.secondaryBackground,
    paddingHorizontal: Layout.baseSize,
    // paddingBottom: Layout.baseSize,
    borderRadius: 10,

    maxHeight: '100%',

    // maxWidth: '95%',
  },
  crossIconContainer: {
    // paddingTop: Layout.baseSize * 0.8,
    // alignItems: 'flex-end',
  },
});
