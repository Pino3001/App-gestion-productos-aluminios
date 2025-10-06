import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { IconButton } from "react-native-paper";

interface ComboboxStyles {
  altura?: number;
  ancho?: number;
  marginTop?: number;
  zIndex?: number;
  menuHeight?: number;
}

interface ComboboxProps<T = any> {
  styles?: ComboboxStyles;
  label?: string;
  items: T[];
  renderItem?: (item: T) => React.ReactNode;
  displayValue?: (item: T) => string;
}

const Demo = <T,>({
  styles,
  label = "sss",
  items = [],
  renderItem,
  displayValue,
}: ComboboxProps<T>) => {
  const [isVisible, setIsVisible] = useState(false);
  const [focus, setFocus] = useState(false);
  const [filteredItems, setFilteredItems] = useState<T[]>(items);
  const comboboxRef = useRef<View>(null);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const [inputValue, setInputValue] = useState("");
  const [selectedItem, setSelectedItem] = useState<T | null>(null);

  const defaultItemRenderer = (item: T) => <Text>{String(item)}</Text>;
  const defaultDisplayValue = (item: T) => 
    typeof item === "string" ? item : JSON.stringify(item);

  // Actualizar items filtrados cuando cambia la lista de items
  useEffect(() => {
    setFilteredItems(items);
  }, [items]);

  const inputPosition = () => {
    comboboxRef.current?.measureInWindow((x, y, width) => {
      setPosition({ top: y + 3, left: x, width });
    });
  };

  const handleSelectItem = (item: T) => {
    setSelectedItem(item);
    setInputValue(displayValue ? displayValue(item) : defaultDisplayValue(item));
    setIsVisible(false);
  };

  return (
    <>
      <View
        ref={comboboxRef}
        onLayout={inputPosition}
        style={{
          height: styles?.altura ?? 40,
          width: styles?.ancho ?? 250,
          borderWidth: focus ? 2 : 1,
          borderRadius: 20,
          borderColor: focus ? "tomato" : "black",
          paddingHorizontal: 18,
          backgroundColor: "white",
          flexDirection: "row",
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <TextInput
          placeholder={label}
          placeholderTextColor="grey"
          style={{
            height: styles?.altura ?? 40,
            fontSize: 18,
            width: (styles?.ancho ?? 250) - 50,
          }}
          cursorColor="tomato"
          selectionColor="tomato"
          onFocus={() => {
            setFocus(true);
            setIsVisible(true);
            if (selectedItem) {
              setInputValue("");
              setSelectedItem(null);
            }
          }}
          onBlur={() => setFocus(false)}
          value={inputValue}
          editable={false}
        />
        <IconButton
          icon="magnify"
          iconColor={focus ? "tomato" : "black"}
          size={22}
          onPress={() => {
            Keyboard.dismiss();
            setIsVisible(true);
          }}
          style={{ right: 15 }}
        />
      </View>
      <Modal
        visible={isVisible}
        transparent
        animationType="none"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsVisible(false)}>
          <View style={StyleSheet.absoluteFill}>
            <View
              style={[
                localStyles.menuContainer,
                {
                  top: position.top,
                  left: position.left,
                  width: position.width,
                  maxHeight: styles?.menuHeight || 300,
                },
              ]}
            >
              <ScrollView style={localStyles.dropdown}>
                {filteredItems.length > 0 ? (
                  filteredItems.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleSelectItem(item)}
                      style={localStyles.item}
                    >
                      {renderItem ? renderItem(item) : defaultItemRenderer(item)}
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={localStyles.noItems}>No hay elementos</Text>
                )}
              </ScrollView>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

const localStyles = StyleSheet.create({
  menuContainer: {
    position: "absolute",
    backgroundColor: "white",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#ccc",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  dropdown: {
    maxHeight: 300,
  },
  item: {
    padding: 6,
    paddingLeft: 10,
  },
  noItems: {
    padding: 10,
    textAlign: "center",
    color: "#666",
  },
});

export default Demo;