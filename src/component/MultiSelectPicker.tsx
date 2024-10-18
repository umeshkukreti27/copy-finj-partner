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

import {ActivityIndicator, Checkbox} from 'react-native-paper'; // React Native Paper Checkbox
import {ArrowDown} from './icon';
import ModalWrapper from './ModalWrapper';
import colors from './colors';

interface MultiSelectPickerProps {
  items: {id: string; label: string; value: any}[]; // Updated to include id
  placeholder?: string;
  onValueChange: (value: {id: string; value: any}[]) => void; // Updated to include id
  value?: {id: string; value: any}[]; // Updated to include id
  iconColor?: string;
  errMessage?: string;
  error?: boolean;
  containerStyle?: object;
  selectedItemStyle?: object;
  isSearchable?: boolean;
  disable?: boolean;
}

const MultiSelectPicker: React.FC<MultiSelectPickerProps> = ({
  items,
  placeholder,
  onValueChange,
  value = [],
  iconColor = 'black',
  errMessage,
  error,
  containerStyle,
  selectedItemStyle,
  isSearchable,
  disable,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const filteredItems = items?.filter(item =>
    item?.label?.toLowerCase()?.includes(searchTerm?.toLowerCase()),
  );

  // Handle item selection and toggling in the multi-select
  const handleSelect = (item: {id: string; value: any}) => {
    const {id} = item;

    // Check if the item with the given ID is already selected
    const isSelected = value.find(selectedItem => selectedItem.id === id);

    const newValue = isSelected
      ? value.filter(selectedItem => selectedItem.id !== id) // Remove item if already selected
      : [...value, item]; // Add item if not selected

    onValueChange(newValue); // Update parent component state
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity
        style={[
          styles.selectedItem,
          selectedItemStyle,
          error && styles.errDropDown,
        ]}
        onPress={() => setModalVisible(true)}
        disabled={disable}
        accessibilityLabel={
          value.length
            ? value
                .map(val => items?.find(item => item.id === val.id)?.label)
                .join(', ')
            : placeholder ?? 'Select options'
        }
        accessibilityRole="button">
        <Text style={styles.selectedText}>
          {value.length
            ? value
                .map(val => items?.find(item => item.id === val.id)?.label)
                .join(', ')
            : placeholder || 'Select options'}
        </Text>
        <ArrowDown />
      </TouchableOpacity>
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errMessage}</Text>
        </View>
      )}

      {/* Modal for dropdown */}
      <ModalWrapper
        visible={modalVisible}
        handleClose={() => setModalVisible(false)}
        title={placeholder ?? ''}>
        <View style={styles.modalContent}>
          {/* Search Input */}

          {/* List of Items */}
          {!!filteredItems ? (
            <FlatList
              data={filteredItems || []}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => handleSelect(item)}>
                  <Checkbox
                    status={
                      value.some(selectedItem => selectedItem.id === item.id)
                        ? 'checked'
                        : 'unchecked'
                    }
                    onPress={() => handleSelect(item)}
                    color={colors.commonColor.blue} // You can customize this color
                  />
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
    marginVertical: 4,
  },
  selectedItem: {
    fontSize: 16,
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
    fontSize: 16,
    color: colors.commonColor.commonBlack,
  },
  errorContainer: {
    marginHorizontal: 4,
  },
  errorText: {
    color: 'red',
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  itemText: {
    fontSize: 12,
    color: 'black',
  },
});

export default MultiSelectPicker;
