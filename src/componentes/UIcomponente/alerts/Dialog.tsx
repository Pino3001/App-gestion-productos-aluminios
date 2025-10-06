import React, { useState } from "react";
import { Dialog, Button, Text, useTheme, Portal } from "react-native-paper";

type DialogComponentProps = {
  Title: string;
  Content_text: string;
  onConfirm: () => void;
  onCancel: () => void;
  visible?: boolean; // Prop opcional para control externo
};

const DialogComponent: React.FC<DialogComponentProps> = ({
  Title,
  Content_text,
  onCancel,
  onConfirm,
  visible = true, // Valor por defecto
}) => {
  const [internalShow, setInternalShow] = useState(true);
  const theme = useTheme();

  // Determina si el diálogo debe mostrarse
  const showDialog = typeof visible !== 'undefined' ? visible : internalShow;

  const handleDismiss = () => {
    setInternalShow(false);
    onCancel();
  };

  const handleConfirm = () => {
    setInternalShow(false);
    onConfirm();
  };

  return (
    <Portal>
      <Dialog
        visible={showDialog}
        onDismiss={handleDismiss}
        style={{
          position: "relative", // Cambiado de absolute a relative para el Portal
          width: "90%",
          alignSelf: "center",
          backgroundColor: theme.colors.background,
          zIndex: 100, // Alto z-index para asegurar que esté encima
          elevation: 100, // Para Android
        }}
      >
        <Dialog.Title style={{ fontWeight: "bold" }}>{Title}</Dialog.Title>
        <Dialog.Content>
          <Text>{Content_text}</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={handleDismiss}>
            Cancelar
          </Button>
          <Button onPress={handleConfirm}>
            Confirmar
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

export default DialogComponent;