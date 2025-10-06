import { View } from "react-native";
import { Divider, Text } from "react-native-paper";

interface CurrencyOption {
  tipo?: "peso"; // Tipo de moneda (opcional, solo definido para "peso")
  multiplicador: number; // Factor de conversión (obligatorio)
  affix: string; // Símbolo o código de moneda (ej. "US$", "€") (obligatorio)
}

interface DetalleAberturaProps {
  serie?: string;
  acabado?: string;
  peso_alum?: number;
  costo_alum?: number;
  precio_accesorios?: number;
  mosquitero?: number;
  vidrio?: number;
  cortina_tipo?: string;
  cortina_costo?: number;
  mano_obra?: number;
  precio_abertura?: number;
  currency?: CurrencyOption;
}

const DetalleAbertura = ({
  serie,
  acabado,
  peso_alum,
  costo_alum,
  precio_accesorios,
  mosquitero,
  vidrio,
  cortina_tipo,
  cortina_costo,
  mano_obra,
  precio_abertura,
  currency,
}: DetalleAberturaProps) => {

  const formatCurrency = (value: number) => {
    if (!value) return null;
    const rounded = Math.round(value * 10) / 10;
    if (currency === undefined) return `${rounded.toFixed(0)} US$`;
    if (currency.tipo === "peso") {
      return `${(rounded * currency.multiplicador).toFixed(0)} ${
        currency.affix
      }`;
    }
    return `${(rounded * currency.multiplicador).toFixed(1)} ${currency.affix}`;
  };

  return (
    <View
      style={{
        borderRadius: 6,
        borderWidth: 0.3,
        paddingVertical: 5,
      }}
    >
      <View
        style={{
          width: "80%",
          alignSelf: "center",
          flexDirection: "column",
          gap: 5,
        }}
      >
        <Text variant="headlineMedium" style={{ textAlign: "center" }}>
          Detalle Abertura
        </Text>
        <Text variant="titleLarge" style={{}}>
          {serie || null}
        </Text>
        <Text variant="titleLarge" style={{}}>
          Acabado: {acabado || null}
        </Text>
        <Text variant="titleLarge" style={{}}>
          {peso_alum
            ? "Peso total de aluminio: " + peso_alum.toFixed(2) + " kg"
            : null}
        </Text>
      </View>
      <Divider style={{ margin: 5, marginHorizontal: 30 }} />
      <View
        style={{
          width: "80%",
          alignSelf: "center",
          flexDirection: "column",
          gap: 5,
        }}
      >
        <Text variant="headlineMedium" style={{ textAlign: "center" }}>
          Costos
        </Text>
        <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
          <Text variant="titleLarge" style={{}}>
            Aluminio:
          </Text>
          <Text variant="titleLarge" style={{}}>
            {costo_alum && formatCurrency(costo_alum)}
          </Text>
        </View>
        <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
          <Text variant="titleLarge" style={{}}>
            Accesorios:
          </Text>
          <Text variant="titleLarge" style={{}}>
            {precio_accesorios && formatCurrency(precio_accesorios)}
          </Text>
        </View>
        {vidrio ? (
          <View
            style={{ justifyContent: "space-between", flexDirection: "row" }}
          >
            <Text variant="titleLarge" style={{}}>
              Vidrio:
            </Text>
            <Text variant="titleLarge" style={{}}>
              {formatCurrency(vidrio)}
            </Text>
          </View>
        ) : null}
        {mosquitero ? (
          <View
            style={{ justifyContent: "space-between", flexDirection: "row" }}
          >
            <Text variant="titleLarge" style={{}}>
              Mosquitero:
            </Text>
            <Text variant="titleLarge" style={{}}>
              {formatCurrency(mosquitero)}
            </Text>
          </View>
        ) : null}
        {cortina_tipo ? (
          <View
            style={{ justifyContent: "space-between", flexDirection: "row" }}
          >
            <Text variant="titleLarge" style={{}}>
              {cortina_tipo}
            </Text>
            <Text variant="titleLarge" style={{}}>
              {cortina_costo && formatCurrency(cortina_costo)}
            </Text>
          </View>
        ) : null}
        <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
          <Text variant="titleLarge" style={{}}>
            Mano de obra:
          </Text>
          <Text variant="titleLarge" style={{}}>
            {mano_obra && formatCurrency(mano_obra)}
          </Text>
        </View>
        <Divider style={{ margin: 5 }} />
        <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
          <Text variant="headlineMedium" style={{}}>
            Subtotal:
          </Text>
          <Text variant="headlineMedium" style={{}}>
            {precio_abertura && formatCurrency(precio_abertura)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default DetalleAbertura;
