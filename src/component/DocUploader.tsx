import React, {ReactNode, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInputProps,
} from 'react-native';
import ActionSheet, {ActionSheetRef} from 'react-native-actions-sheet';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

import {Button} from 'react-native-paper';
import Layout from './Layout';
import colors from './colors';
import {BarIcon, CameraIcon, Gallery, UploadIcon} from './icon';
import {useNavigation} from '@react-navigation/native';

type DocUploaderProps = TextInputProps & {
  onImageSelect: (uri: any) => void;
  label: string;
  variant?: 'Primary' | 'Secondary';
  errMessage?: string;
  error?: boolean;
  value: string;
  icon?: React.ReactNode;
  disable?: boolean;
};

const DocUploader: React.FC<DocUploaderProps> = ({
  onImageSelect,
  label,
  variant = 'Primary',
  errMessage,
  error,
  value,
  icon,
  disable,
}) => {
  // const imageUrl = IMAGE_PREFIX + value;
  const [imageUri, setImageUri] = useState<string | null>(value);
  // console.log('rrrrrrrrrrrrrrrrrrrrrrrrrr', imageUrl);
  const selectImage = async () => {
    try {
      const response = await launchImageLibrary({
        mediaType: 'photo',
        maxWidth: 300,
        maxHeight: 300,
        quality: 1,
        includeBase64: true,
      });

      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const uri = `data:${response?.assets?.[0]?.type};base64,${response?.assets?.[0]?.base64}`;
        console.log(response?.assets?.[0]?.fileName);
        setImageUri(uri);

        onImageSelect(uri);
        handleClose();
      }
    } catch (error) {
      console.log('An unexpected error occurred:', error);
    }
  };

  const selectImageFromCamera = () => {
    launchCamera(
      {
        mediaType: 'photo',
        maxWidth: 300,
        maxHeight: 300,
        quality: 1,
        includeBase64: true,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorCode) {
          console.log('Camera Error: ', response.errorMessage);
        } else if (response.assets && response.assets.length > 0) {
          handleClose();
          // console.log(response?.assets?.[0], 'filefilefile');

          const uri = `data:${response?.assets?.[0]?.type};base64,${response?.assets?.[0]?.base64}`;
          setImageUri(uri);
          onImageSelect(uri);
        }
      },
    );
  };

  const actionSheetRef = useRef<ActionSheetRef>(null);

  const onActionSheetHandler = () => {
    actionSheetRef?.current?.show();
  };

  const handleClose = () => {
    actionSheetRef?.current?.hide();
  };

  const navigation = useNavigation();

  return (
    <>
      {variant === 'Primary' ? (
        <View>
          <View style={styles.innerView}>
            <TouchableOpacity
              disabled={disable}
              style={
                error ? styles.uploadContainerWhenErr : styles.uploadContainer
              }
              onPress={onActionSheetHandler}>
              <View style={styles.placeholderContainer}>
                <Text style={styles.text}>{label}</Text>
                {!imageUri && <UploadIcon height="15" />}
                {!!imageUri && (
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 4,
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('ImageScreen', {imageUri})
                      }>
                      <Text
                        style={{
                          fontSize: 12,
                          color: colors.commonColor.blue,
                          textDecorationLine: 'underline',
                        }}>
                        view
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </TouchableOpacity>
            {/* {!!imageUri && (
              <Image source={{uri: imageUri}} style={styles.image} />
            )} */}
          </View>
          {error && (
            <View style={{marginLeft: Layout.baseSize / 4}}>
              <Text style={{color: 'red', fontSize: 10}}>{errMessage}</Text>
            </View>
          )}
        </View>
      ) : (
        <Button
          icon={() => icon} // Adjust icon rendering
          onPress={onActionSheetHandler}
          style={styles.uploadButton}
          textColor="#0073C9"
          mode="outlined">
          {label}
        </Button>
      )}
      <ActionSheet
        containerStyle={styles.actionsheetContainer}
        ref={actionSheetRef}>
        <View style={styles.barIcon}>
          <BarIcon />
        </View>
        {/* <Text style={styles.heading}>Choose an Action</Text> */}
        <View style={styles.uploader}>
          <TouchableOpacity onPress={selectImageFromCamera}>
            <CameraIcon />
          </TouchableOpacity>

          <TouchableOpacity onPress={selectImage}>
            <Gallery />
          </TouchableOpacity>
        </View>
      </ActionSheet>
    </>
  );
};

const styles = StyleSheet.create({
  innerView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Layout.baseSize / 2,
  },
  heading: {
    marginLeft: Layout.baseSize,
    color: colors.commonColor.commonBlack,
    paddingVertical: Layout.baseSize,
  },
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  barIcon: {
    marginTop: Layout.baseSize / 2,
    alignItems: 'center',
  },
  uploader: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: Layout.baseSize,
  },
  centre: {
    alignSelf: 'center',
  },
  uploadContainer: {
    width: '100%',
    paddingVertical: 14,
    borderWidth: 0.8,
    borderColor: colors.commonColor.grey,
    // borderStyle: 'dashed',
    borderRadius: Layout.baseSize * 0.6,
    justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: colors.commonColor.secondaryBackground,
  },
  uploadContainerWhenErr: {
    width: '100%',
    paddingVertical: 14,
    borderWidth: 0.8,
    borderColor: colors.commonColor.red,
    // borderStyle: 'dashed',
    borderRadius: Layout.baseSize * 0.6,
    justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: colors.commonColor.secondaryBackground,
  },
  placeholderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  actionsheetContainer: {
    borderTopLeftRadius: Layout.baseSize * 2,
    borderTopRightRadius: Layout.baseSize * 2,
    paddingBottom: Layout.baseSize * 2,
  },
  image: {
    height: Layout.baseSize * 3.5,
    width: Layout.baseSize * 5,
    borderRadius: Layout.baseSize * 0.6,
    marginLeft: Layout.baseSize / 2,
  },
  uploadButton: {
    borderRadius: 10,
    color: '#0073C9',
    justifyContent: 'center',
    height: 46,
    borderColor: '#0073C9',
    marginTop: Layout.baseSize / 2,
  },
  text: {
    flexWrap: 'wrap',
    fontSize: 14,
    color: colors.commonColor.commonBlack,
    marginLeft: 5,
    // textAlign: 'center',
  },
});

export default DocUploader;
