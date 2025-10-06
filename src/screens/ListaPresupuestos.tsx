import { View } from "react-native";
import { Button, Icon, Text } from "react-native-paper";
import { useState } from "react";
import { FlatList } from "react-native-gesture-handler";

import { useEffect } from "react";
import { dropTablas } from "../utils/db/tablas";
import { useBD } from "../utils/context/DBcontext";
import { Presupuesto } from "../models/objects/Presupuesto";
import ItemList from "../componentes/UIcomponente/ItemList";

const ListaPresupuestos = () => {
  const [data, setData] = useState<Presupuesto[]>([]);
  const { obtenerPresupuestos } = useBD();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await obtenerPresupuestos();

        // Verifica y transforma los datos si es necesario
        if (Array.isArray(result)) {
          setData(result);
        } else {
          console.error("Los datos recibidos no son un array:", result);
          setData([]);
        }
      } catch (error) {
        console.error("Error al obtener presupuestos:", error);
        setData([]);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/*             <Button
        mode="contained"
        onPress={() => {
          dropTablas();
        }}
        style={{ margin: 10 }}
      >
        Eliminar tablass
      </Button>   */}
      <FlatList
        data={data}
        renderItem={(i) => (
          <>
            <ItemList
              title="Cliente: "
              label={i.item.cliente.nombre}
              subTitle="Fecha: "
              subLabel={i.item.fecha.toLocaleDateString("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "2-digit",
              })}
              subTitle2="Total: "
              subLabel2={i.item.precioTotal.toFixed(2) + " US$"}
              onDelete={() => {}}
              onPress={() => {}}
              isDeleting={false}
              leftIcon={() => <Icon source="star" size={24} color="tomato" />}
            />
          </>
        )}
        style={{ marginBottom: 100 }}
      />
    </View>
  );
};

export default ListaPresupuestos;
