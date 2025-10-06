import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { InsumoPresupuesto } from "../../models/objects/InsumoPresupuesto";
import useAndroidKeyboardHeight from "../hooks/AndroidKeyboardHeight";
import { Accesorio } from "../../models/objects/Accesorio";
import { useCallback, useEffect, useMemo, useState } from "react";
import { TiposAccesorios } from "../../models/tipos/tiposAccesorios";
import { Button, Card, Text } from "react-native-paper";
import Combobox from "../UIcomponente/Combobox";
import { View } from "react-native";
import Spinner from "../UIcomponente/Spinner";
import {
  AcceVentanaItem,
  SubtiposAccesorioVentList,
} from "../../models/tipos/subtiposAccesorios";

interface AccVentanaProps {
  accesorios: Accesorio[];
  onSave: (ip: InsumoPresupuesto) => void;
}

const AccesoriosVentanaSection = ({ accesorios, onSave }: AccVentanaProps) => {
  const androidKeyboardHeight = useAndroidKeyboardHeight();
  const [accesorioSelect, setAccesorioSelect] = useState<Accesorio>(
    () =>
      accesorios.filter((a) => a.tipoAccesorio === TiposAccesorios.VENTANA)[0]
  );
  const [subtipoAccesorio, setSbutipoAccesorio] = useState<AcceVentanaItem>(
    SubtiposAccesorioVentList[0]
  );
  const [cantidad, setCantidad] = useState<number>(1);
  const [multiplicador, setMultiplicador] = useState<number>(1);

  const accesoriosFiltrados = useMemo(
    () =>
      accesorios.filter(
        (a) =>
          a.tipoAccesorio === TiposAccesorios.VENTANA &&
          a.subtipoAccesorio === subtipoAccesorio.value
      ),
    [accesorios, subtipoAccesorio]
  );

  useEffect(() => {
    if (!accesoriosFiltrados.some((p) => p.id === accesorioSelect?.id)) {
      setAccesorioSelect(accesoriosFiltrados[0] || null);
    }
  }, [accesoriosFiltrados, subtipoAccesorio]);

  const subtotal = useMemo(() => {
    const insumoPresu = new InsumoPresupuesto(-1, cantidad, accesorioSelect, {
      tipo: "accesorio",
      multiplicador: multiplicador,
    });
    return parseFloat((insumoPresu.calcularSubTotal() * cantidad).toFixed(1));
  }, [cantidad, multiplicador, accesorioSelect]);

  const handlePresAccesorio = useCallback(() => {
    try {
      if (!accesorioSelect)
        throw new Error("Faltan parametros para crear el producto");

      const ip = new InsumoPresupuesto(
        Date.now(), // ID temporal
        cantidad,
        accesorioSelect,
        {
          tipo: "accesorio",
          multiplicador: multiplicador,
        }
      );
      onSave(ip);
    } catch (error) {
      console.error("Ocurrio un error al crear el producto: ", error);
    }
  }, [cantidad, accesorioSelect, multiplicador, onSave]);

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
          style={{ textAlign: "center", margin: 5, marginTop: 25 }}
        >
          Tipos de Accesorios Ventanas
        </Text>
        <Combobox
          label="Tipos de Accesorios"
          displayValue={(item) => item?.value || ""}
          value={subtipoAccesorio}
          onItemSelect={setSbutipoAccesorio}
          styles={{ ancho: 300, altura: 45 }}
          items={SubtiposAccesorioVentList}
          renderItem={(item) => (
            <Text style={{ height: 20, padding: 0 }}>{item.value}</Text>
          )}
        />
      </>
      <>
        <Text
          variant="bodySmall"
          style={{ textAlign: "center", margin: 5, marginTop: 25 }}
        >
          Accesorios Ventana
        </Text>
        <Combobox
          label="Accesorios Ventanas"
          displayValue={(item) => item?.tipo || ""}
          value={accesorioSelect}
          onItemSelect={setAccesorioSelect}
          styles={{ ancho: 300, altura: 45 }}
          items={accesoriosFiltrados}
          renderItem={(item) => (
            <Text style={{ height: 20, padding: 0 }}>{item.tipo}</Text>
          )}
        />
      </>
      <View
        style={{
          width: "90%",
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 20,
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <View>
          <Text variant="bodySmall" style={{ textAlign: "center", margin: 5 }}>
            Cantidad
          </Text>
          <Spinner onCountChange={setCantidad} width={80} />
        </View>
        <View>
          <Text variant="bodySmall" style={{ textAlign: "center", margin: 5 }}>
            Multiplicador
          </Text>
          <Spinner
            onCountChange={setMultiplicador}
            width={120}
            increment={0.05}
          />
        </View>
      </View>

      <Card
        style={{
          alignSelf: "flex-end",
          marginVertical: 20,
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
          marginTop: 20,
          width: 300,
          alignSelf: "center",
          alignContent: "center",
          alignItems: "center",
        }}
        mode="contained"
        onPress={handlePresAccesorio}
      >
        Confirmar
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default AccesoriosVentanaSection;
