import { View } from "react-native";
import Spinner from "../UIcomponente/Spinner";
import Combobox from "../UIcomponente/Combobox";
import { Button, Card, Text, TextInput } from "react-native-paper";
import { InsumoPresupuesto } from "../../models/objects/InsumoPresupuesto";
import { Vidrio } from "../../models/objects/Vidrio";
import { useCallback, useEffect, useMemo, useState } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import useAndroidKeyboardHeight from "../hooks/AndroidKeyboardHeight";

interface VidrioSectionProps {
  vidrios: Vidrio[];
  onSave: (ip: InsumoPresupuesto) => void;
}
const VidrioSection = ({ vidrios, onSave }: VidrioSectionProps) => {
  const androidKeyboardHeight = useAndroidKeyboardHeight();

  const [cantidad, setCantidad] = useState<number>(1);
  const [vidrioSelect, setVidrioSelect] = useState<Vidrio>(vidrios[0]);
  const [alto, setAlto] = useState<number>(1);
  const [ancho, setAncho] = useState<number>(1);
  const [precioM2, setPrecioM2] = useState<number>(vidrios[0].precio);
  const [errorAncho, setErrorAncho] = useState<boolean>(false);
  const [errorAlto, setErrorAlto] = useState<boolean>(false);
  const [errorPrecio, setErrorPrecio] = useState<boolean>(false);

  useEffect(() => {
    setPrecioM2(vidrioSelect?.precio ?? 1);
  }, [vidrioSelect]);

  // Calcular subtotal memoizado
  const subtotal = useMemo(() => {
    const insumo = new InsumoPresupuesto(-1, cantidad, vidrioSelect, {
      tipo: "vidrio",
      dimensiones: [ancho, alto],
      precio_m2: precioM2,
    });
    return parseFloat((insumo.calcularSubTotal() * cantidad).toFixed(1));
  }, [cantidad, vidrioSelect, ancho, alto, precioM2]);

  // Ancho en mm (mínimo 10)
  const handleAnchoChange = useCallback((txt: string) => {
    const numero = Math.max(10, parseInt(txt, 10) || 10); // Cambiado de 1 a 10
    setAncho(numero);
  }, []);

  // Alto en mm (mínimo 10)
  const handleAltoChange = useCallback((txt: string) => {
    const numero = Math.max(10, parseInt(txt, 10) || 10); // Cambiado de 1 a 10
    setAlto(numero);
  }, []);

  const handlePrecioM2Change = useCallback((txt: string) => {
    const numericText = txt.replace(/[^0-9.]/g, "");
    const nuevoPrecio = Math.max(1, parseFloat(numericText) || 1);
    setPrecioM2(nuevoPrecio);
  }, []);

  const handlePressVidrio = useCallback(() => {
    try {
      if (!vidrioSelect)
        throw new Error("Faltan parametros para crear el producto");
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
        vidrioSelect,
        {
          tipo: "vidrio",
          dimensiones: [ancho, alto],
          precio_m2: precioM2,
        }
      );
      onSave(ip);
    } catch (error) {
      console.error("Ocurrio un error al crear el producto: ", error);
    }
  }, [cantidad, vidrioSelect, ancho, alto, precioM2, onSave]);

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
      <View
        style={{
          width: "90%",
          justifyContent: "center",
          alignItems: "center",
          alignContent: "center",
        }}
      >
        <>
          <Text
            variant="bodySmall"
            style={{ textAlign: "center", margin: 5, marginTop: 20 }}
          >
            Tipos De Vidrios
          </Text>
          <Combobox
            label="Vidrios"
            displayValue={(item) => `${item.tipo} ${item.espesor} mm`}
            styles={{ ancho: 300, altura: 45 }}
            items={vidrios}
            onItemSelect={setVidrioSelect}
            value={vidrioSelect}
            renderItem={(item) => (
              <>
                <Text>
                  {item.tipo} {item.espesor} mm
                </Text>
              </>
            )}
          />
        </>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", marginVertical: 4 }}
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
                  <TextInput.Affix
                    textStyle={{ marginHorizontal: -5 }}
                    text="mm"
                  />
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
                right={
                  <TextInput.Affix
                    textStyle={{ marginHorizontal: -5 }}
                    text="mm"
                  />
                }
                keyboardType="numeric"
                error={errorAlto}
              />
            </View>
          </View>
        </View>

        <View
          style={{
            width: 300,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 50,
            marginTop: 20,
          }}
        >
          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", margin: 5 }}
            >
              Cantidad
            </Text>
            <Spinner onCountChange={setCantidad} width={120}/>
          </View>

          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", margin: 5 }}
            >
              Precio m²
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Precio"
              value={precioM2.toString()}
              onChangeText={handlePrecioM2Change}
              style={{
                height: 45,
                width: 120,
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
            marginTop: 20,
            width: 300,
            alignSelf: "center",
            alignContent: "center",
            alignItems: "center",
          }}
          mode="contained"
          onPress={handlePressVidrio}
        >
          Confirmar
        </Button>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default VidrioSection;
