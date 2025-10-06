import { View, Text } from "react-native";
import SectionHeader from "../componentes/UIcomponente/SectionHeader";
import ExpandableItem from "../componentes/UIcomponente/ExpandableItem";
import { useState } from "react";
import { Button, TextInput } from "react-native-paper";
import { useBD } from "../utils/context/DBcontext";
import EditarPerfil from "../componentes/secciones_editar/EditarPerfil";
import { ScrollView } from "react-native-gesture-handler";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import useAndroidKeyboardHeight from "../componentes/hooks/AndroidKeyboardHeight";

const Catalogo = () => {
  const androidKeyboardHeight = useAndroidKeyboardHeight();

  const [viewPerfiles, setViewPerfiles] = useState(true);
  const [viewVidrio, setViewVidrio] = useState(false);
  const [viewCortinas, setViewCortinas] = useState(false);
  const [viewMosquiteros, setViewMosquiteros] = useState(false);
  const [viewAccesorios, setViewAccesorios] = useState(false);
  const { stateBD } = useBD();
  const { perfiles, cortinas } = stateBD;
  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{
        flexGrow: 1,
      }}
      enableOnAndroid
      extraScrollHeight={androidKeyboardHeight + 20}
      keyboardShouldPersistTaps="handled"
    >
      <ScrollView style={{ flexGrow: 1 }}>
{/*           <Button>Compartir Catalogo</Button>
          <ExpandableItem
            label="Perfiles"
            expanded={!viewPerfiles}
            onToggle={() => setViewPerfiles(!viewPerfiles)}
          >
            {perfiles.map((per) => (
              <View key={per.id}>
                <EditarPerfil perfil={per} />
              </View>
            ))}
          </ExpandableItem>
          <ExpandableItem
            label="Vidrio"
            expanded={!viewVidrio}
            onToggle={() => setViewVidrio(!viewVidrio)}
          ></ExpandableItem>
          <ExpandableItem
            label="Cortinas"
            expanded={!viewCortinas}
            onToggle={() => setViewCortinas(!viewCortinas)}
          >
            {cortinas.map((per) => (
              <View key={per.id}>
                <TextInput />
              </View>
            ))}
          </ExpandableItem>
          <ExpandableItem
            label="Mosquiteros"
            expanded={!viewMosquiteros}
            onToggle={() => setViewMosquiteros(!viewMosquiteros)}
          />
          <ExpandableItem
            label="Accesorios"
            expanded={!viewAccesorios}
            onToggle={() => setViewAccesorios(!viewAccesorios)}
          /> */}
      </ScrollView>
    </KeyboardAwareScrollView>
  );
};

export default Catalogo;
