import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "react-native-paper";
import { ScrollView } from "react-native-gesture-handler";

interface ComboboxItem {
  id: string | number;
  [key: string]: any; // Hace la interfaz más flexible
}

interface ComboboxProps<T extends ComboboxItem> {
  items: T[];
  selectedItem?: T | null;
  onItemSelect: (item: T) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  displayValue?: (item: T) => string;
  keyExtractor?: (item: T) => string;
  renderItem?: (item: T) => React.ReactNode;
  style?: object;
  itemStyle?: object;
  noResultsText?: string;
  error?: boolean;
}

export const ComboboxSearch = <T extends ComboboxItem>({
  items,
  selectedItem,
  onItemSelect,
  placeholder = "Seleccionar...",
  searchPlaceholder = "Buscar...",
  displayValue = (item) => item.label,
  keyExtractor = (item) => String(item.id),
  renderItem,
  style = {},
  itemStyle = {},
  noResultsText = "No se encontraron resultados",
  error = false,
}: ComboboxProps<T>) => {
  const theme = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredItems, setFilteredItems] = useState<T[]>(items);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    setFilteredItems(
      items.filter((item) =>
        displayValue(item).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, items, displayValue]);

  const handleToggle = () => {
    if (isOpen) {
      Keyboard.dismiss();
      setSearchTerm("");
    }
    setIsOpen(!isOpen);
  };

  const handleItemPress = (item: T) => {
    onItemSelect(item);
    setSearchTerm("");
    setIsOpen(false);
    Keyboard.dismiss();
  };

  const renderDefaultItem = (item: T) => (
    <Text style={[styles.itemText, itemStyle]}>{displayValue(item)}</Text>
  );

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={[
          styles.selectedItemContainer,
          {
            borderColor: error ? theme.colors.error : "black",
            borderWidth: error ? 1.5 : 0.7,
          },
        ]}
        onPress={handleToggle}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.selectedItemText,
            { color: error ? theme.colors.error : "#333" },
          ]}
        >
          {selectedItem ? displayValue(selectedItem) : placeholder}
        </Text>
        <MaterialIcons
          name={isOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"}
          size={30}
          color={error ? theme.colors.error : "black"}
        />
      </TouchableOpacity>

      {isOpen && (
        <View style={styles.dropdown}>
          <View style={styles.searchContainer}>
            <TextInput
              ref={inputRef}
              style={styles.searchInput}
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChangeText={setSearchTerm}
              autoCorrect={false}
              showSoftInputOnFocus={true}
              onTouchStart={() => {
                inputRef.current?.focus();
              }}
            />
            <MaterialIcons
              name="search"
              size={26}
              color="grey"
              style={styles.searchIcon}
            />
          </View>

          <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <TouchableOpacity
                  key={keyExtractor(item)}
                  style={[
                    styles.itemContainer,
                    selectedItem?.id === item.id && styles.selectedItem,
                  ]}
                  onPress={() => handleItemPress(item)}
                >
                  {renderItem ? renderItem(item) : renderDefaultItem(item)}
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noResultsText}>{noResultsText}</Text>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 1,
    width: 250,
  },
  selectedItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 30,
    backgroundColor: "#fff",
    height: 40,
    paddingVertical: 0,
    paddingLeft: 20,
  },
  selectedItemText: {
    fontSize: 16,
  },
  dropdown: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    marginTop: 0,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    maxHeight: 300,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    height: 40,
    paddingVertical: 0,
  },
  searchInput: {
    flex: 1,
    padding: 8,
    fontSize: 16,
  },
  searchIcon: {
    marginHorizontal: 8,
  },
  list: { maxHeight: 250 },
  itemContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  itemText: {
    fontSize: 16,
    color: "#333",
  },
  noResultsText: {
    padding: 16,
    textAlign: "center",
    color: "#999",
  },
  selectedItem: {
    backgroundColor: "rgba(255, 99, 71, 0.25)",
  },
});
