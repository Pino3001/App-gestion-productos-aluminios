import { useEffect, useState } from "react";
import { View } from "react-native";
import { Icon, IconButton, Text } from "react-native-paper";

interface SpinnerProps {
  maxCount?: number;
  minCount?: number;
  onCountChange: (count: number) => void; // Callback que devuelve el valor
  increment?: number;
  initialValue?: number; // Valor inicial opcional
  width?: number;
}
const Spinner = ({
  maxCount = 99,
  minCount = 1,
  onCountChange,
  increment = 1,
  initialValue = 1,
  width = 100,
}: SpinnerProps) => {
  const [cont, setCont] = useState<number>(initialValue);
  const [maxAlcanzado, setMaxAlcanzado] = useState(false);
  const [minAlcanzado, setMinAlcanzado] = useState(false);

  // Notifica al padre cuando el contador cambie
  useEffect(() => {
    // Redondea a 2 decimales
    const contRedondeado = Math.round(cont * 100) / 100;

    onCountChange(contRedondeado);
    if (contRedondeado === minCount) setMinAlcanzado(true);
    else setMinAlcanzado(false);
    if (contRedondeado === maxCount) setMaxAlcanzado(true);
    else setMaxAlcanzado(false);
  }, [cont, minCount, maxCount, onCountChange]);

  const handleIncrement = () => {
    setCont((prev) => Math.min(prev + increment, maxCount));
  };

  const handleDecrement = () => {
    setCont((prev) => Math.max(prev - increment, minCount));
  };

  const format_cont = (): string => {
    if(increment < 1 && !Number.isInteger(cont)) {
      return cont.toFixed(2);
    } else return cont.toString();
  };

  return (
    <View
      style={{
        height: 45,
        width: width,
        borderWidth: 1,
        borderColor: "#5c5c5c",
        borderRadius: 40,
        backgroundColor: "white",
        justifyContent: "center",
        padding: 0,
      }}
    >
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "center",
          justifyContent: "center",
          padding: 0,
        }}
      >
        <IconButton
          icon="minus"
          size={26}
          onPress={() => {
            handleDecrement();
          }}
          style={{ width: "30%", height: 30, marginRight: 0 }}
          rippleColor="tomato"
          disabled={minAlcanzado}
        />
        <Text
          variant="bodyMedium"
          style={{ width: Number.isInteger(increment) ? "30%" : "40%", textAlign: "center", fontWeight: "bold" }}
        >
          {format_cont()}
        </Text>
        <IconButton
          icon="plus"
          size={26}
          onPress={() => {
            handleIncrement();
          }}
          style={{ width: "30%", height: 30, marginLeft: 0 }}
          rippleColor="tomato"
          disabled={maxAlcanzado}
        />
      </View>
    </View>
  );
};

export default Spinner;
