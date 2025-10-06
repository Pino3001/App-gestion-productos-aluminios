import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { InsumoPresupuesto } from "../../models/objects/InsumoPresupuesto";
import { KitPerfil } from "../../models/objects/KitPerfil";
import useAndroidKeyboardHeight from "../hooks/AndroidKeyboardHeight";
import { Button, Card, Text } from "react-native-paper";
import Combobox from "../UIcomponente/Combobox";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Serie } from "../../models/objects/Serie";
import { View } from "react-native";
import Spinner from "../UIcomponente/Spinner";
import { Acabado } from "../../models/objects/Acabado";

interface KitProps {
  kit: KitPerfil[];
  series: Serie[];
  acabados: Acabado[];
  onSave: (ip: InsumoPresupuesto) => void;
}

const KitPerfilesSection = ({ kit, series, acabados, onSave }: KitProps) => {
  const androidKeyboardHeight = useAndroidKeyboardHeight();

  const [cantidad, setCantidad] = useState(1);
  const [kitSelect, setKitSelect] = useState<KitPerfil>(kit[0]);
  const [serieSelect, setSerieSelect] = useState<Serie>(series[0]);
  const [acabadoSelected, setAcabadoSelected] = useState<Acabado>(acabados[0]);

  const kitFiltrados = useMemo(
    () => kit.filter((k) => k.serie.id === serieSelect.id),
    [kit, serieSelect]
  );

  useEffect(() => {
    if (!kitFiltrados.some((k) => k.id === kitSelect?.id)) {
      setKitSelect(kitFiltrados[0] || null);
    }
  }, [kitFiltrados]);

  const insumoPresu = useMemo(
    () =>
      new InsumoPresupuesto(-1, cantidad, kitSelect, {
        tipo: "kit",
        acabado_id: acabadoSelected?.id ?? -1,
      }),
    [cantidad, kitSelect, acabadoSelected]
  );

  const subtotal = useMemo(
    () => parseFloat((insumoPresu.calcularSubTotal() * cantidad).toFixed(1)),
    [insumoPresu, cantidad]
  );

  const handlePressKit = useCallback(() => {
    try {
      if (!kitSelect || !acabadoSelected)
        throw new Error("Faltan parametros para crear el producto");

      const ip = new InsumoPresupuesto(
        Date.now(), // ID temporal
        cantidad,
        kitSelect,
        {
          tipo: "kit",
          acabado_id: acabadoSelected?.id,
        }
      );
      onSave(ip);
    } catch (error) {
      console.error("Ocurrio un error al crear el producto: ", error);
    }
  }, [cantidad, kitSelect, acabadoSelected, onSave]);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: "center",
      }}
      enableOnAndroid
      extraScrollHeight={androidKeyboardHeight}
      keyboardShouldPersistTaps="handled"
    >
      <>
        <Text
          variant="bodySmall"
          style={{ textAlign: "center", margin: 5, marginTop: 20 }}
        >
          Series
        </Text>
        <Combobox
          label="Series"
          displayValue={(item) => item?.nombre || ""}
          value={serieSelect}
          onItemSelect={setSerieSelect}
          styles={{ ancho: 300, altura: 45 }}
          items={series}
          renderItem={(item) => <Text>{item.nombre}</Text>}
        />
      </>
      <>
        <Text
          variant="bodySmall"
          style={{ textAlign: "center", margin: 5, marginTop: 10 }}
        >
          Kits de Perfiles
        </Text>
        <Combobox
          label="Kits de Perfiles"
          displayValue={(item) => item?.tipo || ""}
          value={kitSelect}
          onItemSelect={setKitSelect}
          styles={{ ancho: 300, altura: 45 }}
          items={kitFiltrados}
          renderItem={(item) => <Text>{item.tipo}</Text>}
        />
      </>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 10,
          marginTop: 10,
        }}
      >
        <View>
          <Text variant="bodySmall" style={{ textAlign: "center", margin: 5 }}>
            Cantidad
          </Text>
          <Spinner onCountChange={setCantidad} />
        </View>
        <View>
          <Text variant="bodySmall" style={{ textAlign: "center", margin: 5 }}>
            Colores
          </Text>
          <Combobox
            label="Colores"
            displayValue={(item) => item.nombre}
            onItemSelect={setAcabadoSelected}
            value={acabadoSelected}
            styles={{ ancho: 190, altura: 45 }}
            items={acabados}
            renderItem={(item) => <Text>{item.nombre}</Text>}
          />
        </View>
      </View>
      <Card
        style={{
          alignSelf: "flex-end",
          marginVertical: 15,
          width: 120,
          height: 45,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text>
          <Text variant="titleSmall">Total:</Text>
          <Text variant="titleSmall" style={{ color: "red" }}>
            {" "}
            {subtotal}{" "}
          </Text>
          <Text variant="titleSmall" style={{ color: "red" }}>
            US$
          </Text>
        </Text>
      </Card>
      <Button
        style={{
          marginTop: 10,
          width: 300,
          alignSelf: "center",
          alignContent: "center",
          alignItems: "center",
        }}
        mode="contained"
        onPress={handlePressKit}
      >
        Agregar
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default KitPerfilesSection;
