import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Modal,
  FlatList,
  TouchableOpacity,
  Text,
} from 'react-native';
import {ActivityIndicator} from 'react-native-paper';
import colors from './colors';
import ModalWrapper from './ModalWrapper';
import {ArrowDown} from './icon';

interface PickerSelectPickerProps {
  items: {label: string; value: any}[];
  placeholder?: string;
  onValueChange: (value: any) => void;
  value?: any;
  iconColor?: string;
  errMessage?: string;
  error?: boolean;
  containerStyle?: object;
  selectedItemStyle?: object;
  isSearchable?: boolean;
  onBlur?: () => void;
  disable?: boolean;
}

const PickerSelect: React.FC<PickerSelectPickerProps> = ({
  items,
  placeholder,
  onValueChange,
  value,
  errMessage,
  error,
  containerStyle,
  selectedItemStyle,
  isSearchable,
  onBlur,
  disable,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const filteredItems = items?.filter(item =>
    item?.label?.toLowerCase()?.includes(searchTerm?.toLowerCase()),
  );

  // Function to handle item selection
  const handleSelect = (itemValue: any) => {
    onValueChange(itemValue);
    if (onBlur) {
      console.log('on blur called', '');
      onBlur();
    }
    setModalVisible(false); // Close modal after selection
    // Trigger onBlur after modal closes and item is selected
  };

  // Function to handle modal close
  const handleModalClose = () => {
    setModalVisible(false);
    if (onBlur) {
      onBlur();
    } // Trigger onBlur after modal is closed
  };
  return (
    <View style={[styles.container, containerStyle]}>
      {/* Dropdown trigger button */}
      <TouchableOpacity
        style={[
          styles.selectedItem,
          selectedItemStyle,
          error && styles.errDropDown,
        ]}
        disabled={disable}
        onPress={() => setModalVisible(true)}
        accessibilityLabel={
          value
            ? items?.find(item => item?.value === value)?.label
            : placeholder || 'Select an option'
        }
        accessibilityRole="button">
        <Text style={styles.selectedText}>
          {value
            ? items?.length > 0
              ? items?.find(item => item?.value === value)?.label
              : value
            : placeholder || 'Select an option'}
        </Text>
        <ArrowDown />
      </TouchableOpacity>

      {/* Error message */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errMessage}</Text>
        </View>
      )}

      {/* Modal for dropdown */}
      <ModalWrapper
        visible={modalVisible}
        handleClose={handleModalClose}
        title={placeholder ?? ''}>
        <View style={styles.modalContent}>
          {/* Searchable input */}
          {true && (
            <TextInput
              style={styles.searchInput}
              value={searchTerm}
              onChangeText={setSearchTerm}
              placeholder="Search..."
              placeholderTextColor="gray"
            />
          )}
          {/* Display filtered list */}
          {filteredItems?.length > 0 ? (
            <FlatList
              data={filteredItems}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => handleSelect(item)}>
                  <Text style={styles.itemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          ) : (
            <ActivityIndicator color={colors.commonColor.blue} />
          )}
        </View>
      </ModalWrapper>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    backgroundColor: colors.commonColor.secondaryBackground,
  },
  selectedItem: {
    fontSize: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.commonColor.grey,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedText: {
    fontSize: 14,
    color: colors.commonColor.commonBlack,
  },
  errorContainer: {
    marginHorizontal: 4,
  },
  errorText: {
    color: 'red',
    fontSize: 10,
  },
  errDropDown: {
    borderColor: colors.commonColor.red,
  },
  modalContent: {
    paddingVertical: 10,
  },
  searchInput: {
    fontSize: 14,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 25,
    color: 'black',
    marginBottom: 10,
  },
  item: {
    paddingVertical: 10,
  },
  itemText: {
    fontSize: 14,
    color: 'black',
  },
});

export default PickerSelect;
