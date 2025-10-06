import { View } from "react-native";
import Spinner from "../UIcomponente/Spinner";
import Combobox from "../UIcomponente/Combobox";
import { Button, Card, Text, TextInput } from "react-native-paper";
import { Serie } from "../../models/objects/Serie";
import { Acabado } from "../../models/objects/Acabado";
import { Perfil } from "../../models/objects/Perfil";
import { InsumoPresupuesto } from "../../models/objects/InsumoPresupuesto";
import { useCallback, useEffect, useMemo, useState } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import useAndroidKeyboardHeight from "../hooks/AndroidKeyboardHeight";

interface PerfilSectionProps {
  series: Serie[];
  acabados: Acabado[];
  perfiles: Perfil[];
  onSave: (ip: InsumoPresupuesto) => void;
}
const PerfilSection = ({
  series,
  acabados,
  perfiles,
  onSave,
}: PerfilSectionProps) => {
  const androidKeyboardHeight = useAndroidKeyboardHeight();

  const [cantidad, setCantidad] = useState(1);
  const [acabadoSelected, setAcabadoSelected] = useState<Acabado>(acabados[0]);
  const [precioAcabado, setPrecioAcabado] = useState(acabados[0]?.precio ?? 1);
  const [serieSelect, setSerieSelect] = useState(perfiles[0].serie);
  const [perfilSelect, setPerfilSelect] = useState(perfiles[0]);
  const [largoPerfil, setLargoPerfil] = useState(10);
  const [errorLargo, setErrorLargo] = useState<boolean>(false);
  const [errorPrecio, setErrorPrecio] = useState<boolean>(false);


  // Memoizar perfiles filtrados
  const perfilesFiltrados = useMemo(
    () => perfiles.filter((perf) => perf.serie.id === serieSelect?.id),
    [perfiles, serieSelect]
  );

  // Actualizar perfilSelect cuando cambian los perfiles filtrados
  useEffect(() => {
    if (!perfilesFiltrados.some((p) => p.id === perfilSelect?.id)) {
      setPerfilSelect(perfilesFiltrados[0] || null);
    }
  }, [perfilesFiltrados]);

  useEffect(() => {
    if (perfilSelect.serie.nombre === "30" && perfilSelect.tipo === "sq") {
      setPrecioAcabado(acabadoSelected.precio_sq);
    } else {
      setPrecioAcabado(acabadoSelected?.precio ?? 1);
    }
  }, [perfilSelect, acabadoSelected]);

  // Calcular subtotal memoizado
  const subtotal = useMemo(() => {
    const insumo = new InsumoPresupuesto(-1, cantidad, perfilSelect, {
      tipo: "perfil",
      largoCM: largoPerfil,
      acabado_id: acabadoSelected?.id ?? -1,
      precio_acabado: precioAcabado,
    });
    return parseFloat((insumo.calcularSubTotal() * cantidad).toFixed(1));
  }, [cantidad, perfilSelect, largoPerfil, precioAcabado, acabadoSelected]);

  // Handlers optimizados con useCallback
  const handleLargoChange = useCallback((txt: string) => {
    const numero = Math.max(1, parseInt(txt, 10) || 1);
    setLargoPerfil(numero);
  }, []);

  const handlePrecioAcabadoChange = useCallback((txt: string) => {
    const numericText = txt.replace(/[^0-9.]/g, "");
    const nuevoPrecio = Math.max(1, parseFloat(numericText) || 1);
    setPrecioAcabado(nuevoPrecio);
  }, []);

  const handlePressPerfil = useCallback(() => {
    try {
      if (!perfilSelect || !acabadoSelected) {
        throw new Error("Faltan parametros para crear el producto");
      }
      if (largoPerfil <= 10) {
        setErrorLargo(true);
        throw new Error("Falta largo");
      } else {
        setErrorLargo(false);
      }
      if (precioAcabado <= 1) {
        setErrorPrecio(true);
        throw new Error("Falta precio acabado");
      } else {
        setErrorPrecio(false);
      }

      const ip = new InsumoPresupuesto(
        Date.now(), // ID temporal
        cantidad,
        perfilSelect,
        {
          tipo: "perfil",
          largoCM: largoPerfil,
          acabado_id: acabadoSelected.id,
          precio_acabado: precioAcabado,
        }
      );
      onSave(ip);
    } catch (error) {
      console.error("Ocurrio un error al crear el producto: ", error);
    }
  }, [
    cantidad,
    perfilSelect,
    largoPerfil,
    acabadoSelected,
    precioAcabado,
    onSave,
  ]);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: "center",
      }}
      enableOnAndroid
      extraScrollHeight={androidKeyboardHeight + 20}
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
            style={{ textAlign: "center", margin: 5, marginTop: 10 }}
          >
            Series
          </Text>
          <Combobox
            label="Series"
            displayValue={(item) => item.nombre}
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
            Tipos De Perfiles
          </Text>
          <Combobox
            label="Perfiles"
            displayValue={(item) => item.tipo}
            value={perfilSelect}
            onItemSelect={setPerfilSelect}
            styles={{ ancho: 300, altura: 45 }}
            items={perfilesFiltrados}
            renderItem={(item) => <Text>{item.tipo}</Text>}
          />
        </>
        <View
          style={{
            width: 300,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", margin: 5 }}
            >
              Cantidad
            </Text>
            <Spinner onCountChange={setCantidad} />
          </View>
          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", margin: 5 }}
            >
              Largo Perfil
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Largo"
              onChangeText={handleLargoChange}
              style={{
                height: 45,
                width: 130,
                alignSelf: "center",
                backgroundColor: "white",
                fontSize: 14,
              }}
              right={
                <TextInput.Affix
                  text="cm"
                  textStyle={{
                    marginLeft: -15,
                    marginRight: -10,
                    fontSize: 14,
                  }}
                />
              }
              outlineStyle={{ borderRadius: 20 }}
              inputMode="numeric"
              error={errorLargo}
            />
          </View>
        </View>
        <View
          style={{
            width: 300,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", margin: 5 }}
            >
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
          <View>
            <Text
              variant="bodySmall"
              style={{ textAlign: "center", margin: 5 }}
            >
              Precio Color
            </Text>
            <TextInput
              mode="outlined"
              value={precioAcabado.toString()}
              onChangeText={handlePrecioAcabadoChange}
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
            marginTop: 0,
            width: 300,
            alignSelf: "center",
            alignContent: "center",
            alignItems: "center",
          }}
          mode="contained"
          onPress={handlePressPerfil}
        >
          Agregar
        </Button>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default PerfilSection;
