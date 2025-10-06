import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Text, TextInput } from "react-native-paper";
import { useEffect, useState } from "react";

interface styles {
  altura?: number;
  ancho?: number;
  marginTop?: number;
  zIndex?: number;
  menuHeight?: number;
}

/**
 * Asi se gestiona el cerrar menu desde el padre:
 * <TouchableWithoutFeedback onPress={handlePress}>
 * 
 * Variables necesarias y funciones
 * const [cerrarCombo, setCerrarCombo] = useState(false);

const handlePress = () => {
  console.log("Cerrando menú");
  Keyboard.dismiss();
  setCerrarCombo(true); // Activa el cierre
};

const handleMenuCerrado = () => {
  console.log("Menú cerrado, reseteando estado");
  setCerrarCombo(false); // Resetea para futuros usos
};

  <Combobox
    cerrarMenu={cerrarCombo}
    onMenuCerrado={handleMenuCerrado}
// ... otras props
  />
 */

interface ComboboxProps {
  styles?: styles;
  label?: string;
  items: any[];
  renderItem: (item: any) => React.ReactNode;
  onItemPress?: (item: any) => void;
  propiedadMostrar?: string; // Propiedad para mostrar en el input
  cerrarMenu?: boolean;
  onMenuCerrado?: () => void;
}

const ComboboxD = ({
  styles,
  label,
  items = [],
  renderItem,
  onItemPress,
  propiedadMostrar, // Propiedad del objeto a mostrar en el input
  cerrarMenu,
  onMenuCerrado,
}: ComboboxProps) => {
  const [magnifyPress, setMagnifyPress] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [itemsCombo, setItemsCombo] = useState<any[]>(items); // Estado para los items del combobox
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    setItemsCombo(items);
  }, [items]);

  useEffect(() => {
    if (cerrarMenu) {
      setMagnifyPress(false);
      Keyboard.dismiss();
      onMenuCerrado?.(); // Notifica al padre que el menú se cerró
    }
  }, [cerrarMenu, onMenuCerrado]);

  // Función por defecto para renderizar items si no se proporciona una
  const defaultRenderItem = (item: any) => <Text>{item}</Text>;

  const handleItemPress = (item: any) => {
    setSelectedItem(item);
    if (onItemPress) {
      onItemPress(item); // Notifica al padre
    }
    setMagnifyPress(false); // Cierra el menú después de seleccionar
  };

  const obtenerValorMostrar = () => {
    // Obtiene el valor a mostrar en el input
    if (!selectedItem) return searchText;
    if (propiedadMostrar && typeof selectedItem === "object") {
      return selectedItem[propiedadMostrar];
    }
    return selectedItem.toString();
  };

  const searchItem = (texto: string) => {
    setSearchText(texto); // cuando cambia el texto, actualiza el estado
    if (texto !== "") {
      setMagnifyPress(true); // Abre el menu al escribir
    }
    setSelectedItem(null); // resetea el item al comenzar una busqueda
    if (!texto) {
      setItemsCombo(items); // Si el texto está vacío, muestra todos los items
      return;
    }
    if (propiedadMostrar) {
      const filteredItems = items.filter((item) =>
        item[propiedadMostrar].toLowerCase().includes(texto.toLowerCase())
      );
      setItemsCombo(filteredItems);
    }
  };

  const presMagnify = () => {
    setMagnifyPress(!magnifyPress);
    Keyboard.dismiss();
    setSearchText("");
    setItemsCombo(items);
  };

  return (
    <View
      style={{ flexDirection: "column", marginTop: styles?.marginTop || 0 }}
    >
      <View
        style={{
          height: styles?.altura || 50,
          width: styles?.ancho || 250,
        }}
      >
        <TextInput
          mode="outlined"
          placeholder={label}
          value={obtenerValorMostrar()}
          outlineStyle={{ borderRadius: 50 }}
          onChangeText={(searchText) => {
            searchItem(searchText);
          }}
          right={
            <TextInput.Icon
              icon="magnify"
              color="black"
              size={20}
              onPress={presMagnify}
              disabled={false}
            />
          }
          style={{
            height: styles?.altura || 50,
            backgroundColor: "white",
            zIndex: styles?.zIndex || 1,
          }}
        />
      </View>

      {magnifyPress && (
        <View
          style={[localStyles.menuContainer, { width: styles?.ancho || 250 }]}
        >
          <ScrollView
            style={[
              localStyles.dropdown,
              { maxHeight: styles?.menuHeight || 300 },
            ]}
          >
            {itemsCombo.length > 0 ? (
              itemsCombo.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleItemPress(item)}
                  style={{
                    padding: 10,
                    flexDirection: "column",
                    borderBottomColor: "black",
                    borderBottomWidth: index === items.length - 1 ? 0 : 0.5,
                  }}
                >
                  {renderItem ? renderItem(item) : defaultRenderItem(item)}
                </TouchableOpacity>
              ))
            ) : (
              <Text style={{ padding: 10 }}>No hay elementos</Text>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const localStyles = StyleSheet.create({
  dropdown: {
    // Altura máxima antes de hacer scroll
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    marginTop: 1,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  menuContainer: {
    position: "absolute",
    top: "100%", // Coloca el menú justo debajo del input
    left: 0,
    right: 0,
    zIndex: 999,
  },
});

export default ComboboxD;
