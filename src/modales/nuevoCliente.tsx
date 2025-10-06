import React, { forwardRef, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, Modal, Portal, Text, TextInput } from "react-native-paper";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import TuplaTextInput from "../componentes/UIcomponente/TuplaTextImput";
import SectionHeader from "../componentes/UIcomponente/SectionHeader";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Cliente } from "../models/objects/Cliente";
import useAndroidKeyboardHeight from "../componentes/hooks/AndroidKeyboardHeight";

interface NuevoClienteProps {
  handleDone: () => void;
  onConfirm: (cliente: Cliente) => void;
  visible: boolean;
  hideModal: () => void;
  ref: React.RefObject<any>;
}

export type AgregarAberturaRef = {
  open: () => void;
};
const NuevoCliente = forwardRef<AgregarAberturaRef, NuevoClienteProps>(
  ({ handleDone, onConfirm, visible, hideModal }, ref) => {
    const androidKeyboardHeight = useAndroidKeyboardHeight();
    const [error, setError] = useState<boolean>(false);
    const [nombre, setNombre] = useState("");
    const [direccion, setDireccion] = useState("");
    const [contacto, setContacto] = useState("");
    const [rut, setRut] = useState("");

    const createCliente = () => {
      let nuevoCliente;
      if (nombre !== "") {
        nuevoCliente = new Cliente(-1, nombre, direccion, contacto, rut);
        onConfirm(nuevoCliente);
        hideModal();
      } else {
        setError(true);
      }
    };

    return (
      <Portal>
        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={styles.containerStyle}
          style={{}}
        >
          <KeyboardAwareScrollView
            contentContainerStyle={{}}
            enableOnAndroid
            extraScrollHeight={androidKeyboardHeight}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                alignItems: "center",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 5,
              }}
            >
              <SectionHeader
                title="Nuevo Cliente"
                flexdivider={0.3}
                flextext={0.36}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <TuplaTextInput
                  label="Nombre"
                  placeholder="Nombre"
                  onChangeText={setNombre}
                  onError={error}
                />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <TuplaTextInput
                  label="Direccion"
                  placeholder="Direccion"
                  onChangeText={setDireccion}
                />
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <TuplaTextInput
                  label="Contacto"
                  placeholder="Contacto"
                  onChangeText={setContacto}
                />
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 5,
                }}
              >
                <TuplaTextInput
                  label="RUT"
                  placeholder="RUT"
                  onChangeText={setRut}
                />
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 15,
                }}
              >
                <Button
                  mode="contained"
                  onPress={() => {
                    createCliente();
                  }}
                  icon={() => (
                    <FontAwesome name="check" size={32} color="white" />
                  )}
                  style={[styles.button]}
                  labelStyle={{ color: "white", fontSize: 16 }}
                >
                  Confirmar
                </Button>
              </View>
            </View>
          </KeyboardAwareScrollView>
        </Modal>
      </Portal>
    );
  }
);

const styles = StyleSheet.create({
  containerStyle: {
    backgroundColor: "white",
    padding: 15,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: "center",
    justifyContent: "center",
    width: "90%",
    borderWidth: 0.4,
    borderColor: "black",
    overflow: "hidden",
  },
  button: {
    backgroundColor: "tomato",
    width: 250,
    height: 40,
    borderWidth: 1,
    marginBottom: 5,
  },
});

export default NuevoCliente;
