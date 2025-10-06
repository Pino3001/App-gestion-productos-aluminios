import {
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Text, TextInput, useTheme } from "react-native-paper";
import { useEffect, useState, useRef, useCallback } from "react";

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
  onItemSelect?: (item: T) => void;
  displayValue?: ((item: T) => string) | (keyof T)[];
  separator?: string;
  isReadOnly?: boolean;
  value?: T;
  error?: boolean;
}

const Combobox = <T extends { id?: any }>({
  styles,
  label,
  items = [],
  renderItem,
  onItemSelect,
  displayValue,
  separator = " - ",
  isReadOnly = false,
  value,
  error = false,
}: ComboboxProps<T>) => {
  const theme = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const comboboxRef = useRef<View>(null);

  // Estado derivado para el valor mostrado
  /*   const displayValue = value
    ? displayProperty && typeof value === "object"
      ? String(value[displayProperty as keyof typeof value])
      : String(value)
    : ""; */

  const measureInputPosition = useCallback(() => {
    comboboxRef.current?.measureInWindow((x, y, width) => {
      setPosition({ top: y, left: x, width });
    });
  }, []);

  const handleItemSelection = useCallback(
    (item: T) => {
      onItemSelect?.(item);
      setIsVisible(false);
      Keyboard.dismiss();
    },
    [onItemSelect]
  );

  const toggleVisibility = useCallback(() => {
    if (!isVisible) {
      measureInputPosition();
      Keyboard.dismiss(); // Previene que aparezca el teclado
    }
    setIsVisible((prev) => !prev);
  }, [isVisible, measureInputPosition]);

  const getDisplayText = (item: T): string => {
    if (!item) return "";

    if (typeof displayValue === "function") {
      return displayValue(item); // Si es función, la usamos
    }

    if (Array.isArray(displayValue)) {
      // Si es array, unimos las propiedades
      return displayValue
        .map((prop) => item[prop]?.toString() ?? "")
        .filter(Boolean)
        .join(separator);
    }

    // Valor por defecto
    return item.id ? `ID: ${item.id}` : String(item);
  };

  const inputValue = value ? getDisplayText(value) : "";

  const defaultItemRenderer = useCallback(
    (item: T) => (
      <Text>
        {inputValue && typeof item === "object"
          ? String(item[inputValue as keyof typeof item])
          : String(item)}
      </Text>
    ),
    [inputValue]
  );

  return (
    <>
      <View
        ref={comboboxRef}
        style={{
          marginTop: styles?.marginTop || 0,
          padding: 0,
          margin: 0,
          zIndex: styles?.zIndex,
        }}
        onLayout={measureInputPosition}
      >
        <Pressable onPress={toggleVisibility}>
          <TextInput
            mode="outlined"
            placeholder={label}
            value={inputValue}
            outlineStyle={{ borderRadius: 50 }}
            editable={false}
            right={
              !isReadOnly && (
                <TextInput.Icon
                  icon={isVisible ? "chevron-up" : "chevron-down"}
                  color={error ? theme.colors.error : "black"}
                  size={30}
                  onPress={toggleVisibility}
                />
              )
            }
            error={error}
            style={{
              fontSize: inputValue.length > 25 ? 12 : 16,
              textAlign: isReadOnly ? "center" : "left",
              height: styles?.altura || 50,
              width: styles?.ancho || 250,
              backgroundColor: "white",
            }}
            contentStyle={{ paddingLeft: 20 }}
          />
        </Pressable>
      </View>

      <Modal
        visible={isVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsVisible(false)}>
          <View style={StyleSheet.absoluteFill}>
            <View
              style={[
                localStyles.menuContainer,
                {
                  top: position.top + 5,
                  left: position.left,
                  width: position.width,
                  maxHeight: styles?.menuHeight || 300,
                },
              ]}
            >
              <ScrollView
                style={localStyles.dropdown}
                keyboardShouldPersistTaps="handled"
              >
                {items.length > 0 ? (
                  items.map((item, index) => (
                    <TouchableOpacity
                      key={item.id ?? index}
                      onPress={() => handleItemSelection(item)}
                      style={[
                        localStyles.item,
                        value?.id === item.id && localStyles.selectedItem,
                      ]}
                    >
                      {renderItem
                        ? renderItem(item)
                        : defaultItemRenderer(item)}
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
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  dropdown: {
    maxHeight: 300,
  },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  selectedItem: {
    backgroundColor: "rgba(255, 99, 71, 0.25)", // Tomato claro transparente
  },
  noItems: {
    padding: 16,
    textAlign: "center",
    color: "#999",
  },
});

export default Combobox;
