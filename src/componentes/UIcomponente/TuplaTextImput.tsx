import {
  View,
} from "react-native";
import { HelperText, Text, TextInput } from "react-native-paper";

interface TuplaTextInputProps {
  label: string;
  placeholder: string;
  siguienteImput?: () => void;
  value?: string;
  onChangeText?: (txt: string) => void;
  onError?: boolean;
}

const TuplaTextInput = ({
  label,
  placeholder,
  siguienteImput,
  value,
  onChangeText,
  onError = false,
}: TuplaTextInputProps) => {
  return (
    <View
      style={{
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
      }}
    >
      <Text
        variant="bodyMedium"
        style={{ alignSelf: "flex-end", width: "30%" }}
      >
        {label + ":"}
      </Text>
      <TextInput
        mode="flat"
        placeholder={placeholder}
        textAlignVertical="center"
        value={value}
        placeholderTextColor={"grey"}
        returnKeyType="next"
        onSubmitEditing={siguienteImput}
        onChangeText={onChangeText}
        error={onError}
        style={{
          width: "70%",
          height: 35,
          marginVertical: 0,
        }}
      />
      {!onError && (
        <HelperText type="error" visible={!!onError}>
          {onError}
        </HelperText>
      )}
    </View>
  );
};

export default TuplaTextInput;
