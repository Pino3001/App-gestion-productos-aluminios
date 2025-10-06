import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import useAndroidKeyboardHeight from "../hooks/AndroidKeyboardHeight";
import { Perfil } from "../../models/objects/Perfil";
import { TextInput } from "react-native-paper";
import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import TuplaTextInput from "../UIcomponente/TuplaTextImput";
import { useState } from "react";
import ExpandableItem from "../UIcomponente/ExpandableItem";

interface EditarPerfilProps {
  perfil: Perfil;
}
const EditarPerfil = ({ perfil }: EditarPerfilProps) => {
  const [viewPerfiles, setViewPerfiles] = useState(true);

  return (
    <View
      style={{
        flex: 1,
        width: "100%",
        alignSelf: "center",
        marginVertical: 10,
      }}
    >
      <ExpandableItem
        label={perfil.tipo}
        expanded={!viewPerfiles}
        onToggle={() => setViewPerfiles(!viewPerfiles)}
      >
        <View style={{ gap: 10, marginVertical: 10 }}>
          <TuplaTextInput
            label="Peso Perfil"
            placeholder="Gramos x metro"
            value={perfil.gramosMetro.toString()}
          />
        </View>
      </ExpandableItem>
    </View>
  );
};

export default EditarPerfil;
