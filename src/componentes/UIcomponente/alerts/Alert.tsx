import React, { useState } from "react";
import { Dialog, Button, Text, Icon, useTheme, Portal } from "react-native-paper";

type AlertComponentProps = {
  Title: string;
  Content_text: string;
  onCancel: () => void;
};

const AlertComponent: React.FC<AlertComponentProps> = ({
  Title,
  Content_text,
  onCancel,
}) => {
  const [showDialog, setShowDialog] = useState(true);
  const theme = useTheme();

  return (
    <Portal>
      <Dialog
        visible={showDialog}
        onDismiss={() => {
          setShowDialog(false);
          onCancel();
        }}
        style={{
          position: "absolute",
          width: "90%",
          alignSelf: "center",
          backgroundColor: theme.colors.background,
          zIndex: 100, // Mayor que el Combobox
          elevation: 100, // Para Android
        }}
      >
        <Dialog.Title style={{ fontWeight: "bold" }}>
          <>{Title} <Icon source="alert" size={26} color="#fc9e12ff" /></>
        </Dialog.Title>
        <Dialog.Content>
          <Text>{Content_text}</Text>
        </Dialog.Content>
      </Dialog>
    </Portal>
  );
};

export default AlertComponent;