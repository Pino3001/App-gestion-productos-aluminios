import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Cortina } from "../../models/objects/Cortina";
import { InsumoPresupuesto } from "../../models/objects/InsumoPresupuesto";
import useAndroidKeyboardHeight from "../hooks/AndroidKeyboardHeight";
import Combobox from "../UIcomponente/Combobox";
import {
  CortinaTipoItem,
  TipoCortina,
  TiposCortina,
  tiposCortinaList,
} from "../../models/tipos/tiposCortina";
import { Button, Card, Text, TextInput } from "react-native-paper";
import { useCallback, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import Spinner from "../UIcomponente/Spinner";

interface CortinaSectionProps {
  cortinas: Cortina[];
  onSave: (ip: InsumoPresupuesto) => void;
}

const CortinaSection = ({ cortinas, onSave }: CortinaSectionProps) => {
  const androidKeyboardHeight = useAndroidKeyboardHeight();

  const [tipoCortinaSelect, setTipoCortinaSelect] = useState<CortinaTipoItem>(
    tiposCortinaList[0]
  );
  const [cortinaSelect, setCortinaSelect] = useState<Cortina>(cortinas[0]);
  const [cantidad, setCantidad] = useState<number>(0);
  const [alto, setAlto] = useState<number>(1);
  const [ancho, setAncho] = useState<number>(1);
  const [precioM2, setPrecioM2] = useState<number>(cortinas[0].precio);
  const [multiplicador, setMultiplicador] = useState<number>(1);
  const [errorAncho, setErrorAncho] = useState<boolean>(false);
  const [errorAlto, setErrorAlto] = useState<boolean>(false);
  const [errorPrecio, setErrorPrecio] = useState<boolean>(false);
  // Filtro cortinas por tipo
  const CortinasFiltradas = useMemo(
    () => cortinas.filter((c) => c.tipoCortina === tipoCortinaSelect.value),
    [cortinas, tipoCortinaSelect]
  );

  useEffect(() => {
    if (!CortinasFiltradas.some((p) => p.id === cortinaSelect?.id)) {
      setCortinaSelect(CortinasFiltradas[0] || null);
    }
  }, [CortinasFiltradas]);

  useEffect(() => {
    setPrecioM2(cortinaSelect?.precio ?? 1);
  }, [cortinaSelect]);

  const subtotal = useMemo(() => {
    const insumo = new InsumoPresupuesto(-1, cantidad, cortinaSelect, {
      tipo: "cortina",
      dimensiones: [ancho, alto],
      precio_m2: precioM2,
      multiplicador: multiplicador,
    });
    return parseFloat((insumo.calcularSubTotal() * cantidad).toFixed(2));
  }, [cantidad, cortinaSelect, ancho, alto, precioM2, multiplicador]);

  // Ancho en mm (mínimo 10)
  const handleAnchoChange = useCallback((txt: string) => {
    const numero = Math.max(10, parseInt(txt, 10) || 10);
    setAncho(numero);
  }, []);

  // Alto en mm (mínimo 10)
  const handleAltoChange = useCallback((txt: string) => {
    const numero = Math.max(10, parseInt(txt, 10) || 10);
    setAlto(numero);
  }, []);

  const handlePrecioM2Change = useCallback((txt: string) => {
    const numericText = txt.replace(/[^0-9.]/g, "");
    const nuevoPrecio = Math.max(0, parseFloat(numericText) || 1);
    setPrecioM2(nuevoPrecio);
  }, []);

  //!!!!!!REVISAR QUITAR USECALLBACK
  const handlePressCortina = useCallback(() => {
    try {
      if (!cortinaSelect) {
        throw new Error("Falta una cortina para para crear el producto");
      }
      if (ancho <= 1 && alto <= 1) {
        if (precioM2 <= 1) {
          setErrorPrecio(true);
        }
        setErrorAncho(true);
        setErrorAlto(true);
        throw new Error("Faltan parametros para crear el producto");
      }
      if (ancho <= 1) {
        setErrorAncho(true);
        throw new Error("Faltan alto para crear el producto");
      } else {
        setErrorAncho(false);
      }
      if (alto <= 1) {
        setErrorAlto(true);
        throw new Error("Faltan alto para crear el producto");
      } else {
        setErrorAlto(false);
      }
      if (precioM2 <= 1) {
        setErrorPrecio(true);
        throw new Error("Faltan precio para crear el producto");
      } else {
        setErrorPrecio(false);
      }

      const ip = new InsumoPresupuesto(
        Date.now(), // ID temporal
        cantidad,
        cortinaSelect,
        {
          tipo: "cortina",
          dimensiones: [ancho, alto],
          precio_m2: precioM2,
          multiplicador: multiplicador,
        }
      );
      onSave(ip);
    } catch (error) {
      console.error("Ocurrio un error al crear el producto: ", error);
    }
  }, [cantidad, cortinaSelect, ancho, alto, precioM2, multiplicador, onSave]);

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
          style={{ textAlign: "center", margin: 5, marginTop: 10 }}
        >
          Tipos De Cortinas
        </Text>
        <Combobox
          label="Tipos de Cortinas"
          displayValue={(item) => item?.value || ""}
          value={tipoCortinaSelect}
          onItemSelect={(item) => setTipoCortinaSelect(item)}
          styles={{ ancho: 300, altura: 45 }}
          items={tiposCortinaList}
          renderItem={(item) => <Text>{item.value}</Text>}
        />
      </>
      <>
        <Text
          variant="bodySmall"
          style={{ textAlign: "center", margin: 5, marginTop: 10 }}
        >
          Cortinas
        </Text>
        <Combobox
          label="Cortinas"
          displayValue={(item) => item.tipo}
          value={cortinaSelect}
          onItemSelect={setCortinaSelect}
          styles={{ ancho: 300, altura: 45 }}
          items={CortinasFiltradas}
          renderItem={(item) => <Text>{item.tipo}</Text>}
        />
      </>
      <>
        <Text
          variant="bodySmall"
          style={{ textAlign: "center", marginVertical: 4, marginTop: 10 }}
        >
          Dimensiones
        </Text>
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <TextInput
            placeholder="Ancho"
            mode="outlined"
            onChangeText={handleAnchoChange}
            style={{
              width: 120,
              height: 40,
              textAlign: "center",
              backgroundColor: "white",
            }}
            outlineStyle={{ borderRadius: 30 }}
            keyboardType="numeric"
            right={
              <TextInput.Affix textStyle={{ marginHorizontal: -5 }} text="mm" />
            }
            error={errorAncho}
          />

          <Text variant="titleLarge" style={{ marginHorizontal: 10 }}>
            X
          </Text>

          <TextInput
            placeholder="Alto"
            mode="outlined"
            onChangeText={handleAltoChange}
            style={{
              width: 120,
              height: 40,
              textAlign: "center",
              backgroundColor: "white",
            }}
            outlineStyle={{ borderRadius: 30 }}
            keyboardType="numeric"
            right={
              <TextInput.Affix textStyle={{ marginHorizontal: -5 }} text="mm" />
            }
            error={errorAlto}
          />
        </View>
      </>
      <View
        style={{
          width: "90%",
          flexDirection: "row",
          justifyContent: "center",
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
            Precio m²
          </Text>
          <TextInput
            mode="outlined"
            placeholder="Precio"
            value={precioM2.toString()}
            onChangeText={handlePrecioM2Change}
            style={{
              height: 45,
              width: 100,
              alignSelf: "center",
              backgroundColor: "white",
              fontSize: 14,
            }}
            right={
              <TextInput.Affix
                text="U$S"
                textStyle={{
                  marginLeft: -15,
                  marginRight: -10,
                  fontSize: 14,
                }}
              />
            }
            outlineStyle={{ borderRadius: 20 }}
            inputMode="numeric"
            error={errorPrecio}
          />
        </View>
        <View>
          <Text variant="bodySmall" style={{ textAlign: "center", margin: 5 }}>
            Multiplicador
          </Text>
          <Spinner
            onCountChange={setMultiplicador}
            width={80}
            increment={0.05}
          />
        </View>
      </View>
      <Card
        style={{
          alignSelf: "flex-end",
          marginVertical: 10,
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
          marginTop: 5,
          width: 300,
          alignSelf: "center",
          alignContent: "center",
          alignItems: "center",
        }}
        mode="contained"
        onPress={handlePressCortina}
      >
        Confirmar
      </Button>
    </KeyboardAwareScrollView>
  );
};

export default CortinaSection;
