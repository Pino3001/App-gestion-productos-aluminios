import React, { useEffect, useState } from "react";
import { View, StyleSheet, FlatList } from "react-native";
import {
  Button,
  Divider,
  FAB,
  IconButton,
  Text,
  useTheme,
} from "react-native-paper";
import SectionHeader from "../componentes/UIcomponente/SectionHeader";
import NuevoCliente from "../modales/nuevoCliente";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useBD } from "../utils/context/DBcontext";
import Items from "../componentes/UIcomponente/Items";
import AgregarInsumo from "../modales/agregarInsumo";
import { Cliente } from "../models/objects/Cliente";
import { InsumoPresupuesto } from "../models/objects/InsumoPresupuesto";
import { Presupuesto } from "../models/objects/Presupuesto";
import { GenerarPDF } from "../pdfs/pdfGenerator";
import DialogComponent from "../componentes/UIcomponente/alerts/Dialog";
import AlertComponent from "../componentes/UIcomponente/alerts/Alert";
import { ComboboxSearch } from "../componentes/UIcomponente/ComboboxSearch";

const PresupuestoInsumo = () => {
  const theme = useTheme();
  const [dialogEliminar, setDialogEliminar] = useState<boolean>(false);
  const [id_eliminar, setId_eliminar] = useState<number | null>(null);
  const [alertCliente, setAlertCliente] = useState<boolean>(false);
  const [errorCliente, setErrorCliente] = useState<boolean>(false);
  const [nuevoCliente, setNuevoCliente] = useState(false);
  const { stateBD } = useBD();
  const { clientes, acabados } = stateBD;
  const [agregarInsumo, setAgregarInsumo] = useState(false);
  const [clienteSelected, setClienteSelected] = useState<Cliente | undefined>(
    undefined
  );
  const [insumoP, setInsumoP] = useState<InsumoPresupuesto[]>([]);
  const [total, setTotal] = useState<number>(0);

  // Calculo del total del presupuesto para mostrar en pantalla y para colocar como prop del Presupuesto
  useEffect(() => {
    const tot = insumoP.reduce((total, ip) => {
      const subtotal = ip.subtotal ?? 0;
      const cantidad = Number(ip.cantidad) || 0;
      return total + subtotal * cantidad;
    }, 0);
    setTotal(tot);
  }, [insumoP]);

  // Efecto para recetear el color de error al seleccionar un cliente
  useEffect(() => {
    setErrorCliente(false);
  }, [clienteSelected]);

  // Insertar cliente creado en DB.
  const handleInsertarCliente = async (cliente: Cliente) => {
    try {
      if (!cliente) throw new Error("Cliente no puede ser nulo");

      // 1. Insertar en DB y obtener cliente con ID real
      const clienteDB = await cliente.insertDB();

      // 2. Actualizar estado
      setClienteSelected(clienteDB);

      console.log("Cliente guardado:", clienteDB);
    } catch (error) {
      console.error("Error al insertar cliente:", error);
      // Mostrar error al usuario si es necesario
    }
  };

  // Agrego el insumo a presupuestar a mi lista de insumosPresupuestos
  const handleInsumoPresupuesto = (ip: InsumoPresupuesto) => {
    setInsumoP((prev) => [...prev, ip]);
  };

  //Borrar el producto presupuestado de la lista local de InsumoPresupuesto (insumoP)
  const handleDeleteInsumoP = () => {
    if (id_eliminar === null) throw Error("Item id no seleccionado!");
    else setInsumoP((prev) => prev.filter((item) => item.id !== id_eliminar));
  };

  // Guardo todos los insumos que utilizara el presupuesto en la db.
  const guardarInsumosPresupuestos = async () => {
    if (!insumoP?.length) {
      console.warn("La lista de insumos está vacía o no definida");
      return;
    }

    try {
      // Ejecutar todas las inserciones en paralelo
      const results = await Promise.all(
        insumoP.map((insumo) => insumo.insertDB())
      );

      console.log(`${results.length} insumos guardados correctamente`);
      return results;
    } catch (error) {
      console.error("Error al guardar insumos:", error);
      throw error;
    }
  };

  // Confirmacion del presupuesto, guardo en bd y doy accion a compartir
  const guardarPresupuesto = async () => {
    if (!clienteSelected || clienteSelected.id <= 0) {
      // 👈 Verifica ID inválido
      setAlertCliente(true);
      setErrorCliente(true);
      throw Error("Cliente no válido o no guardado correctamente");
    }
    console.log(clienteSelected);
    const presu: Presupuesto = new Presupuesto(
      -1,
      new Date(),
      total,
      clienteSelected
    );
    try {
      const presuGuardado = await presu.insertDB(); // Funcion de la clase para insertar en db.
      if (presuGuardado) {
        // una ves creado el Presupuesto obrengo el id para colocarlo en cada dato de tipo InsumoPresupuesto
        await Promise.all(
          insumoP.map((insumo) => {
            insumo.updatePresupuesto(presuGuardado);
            console.log(
              `Presupuesto con id ${presuGuardado.id} correctamente en el InsumoPResupuesto ${insumo.insumo.tipo}`
            );
          })
        );
        presuGuardado.setItems = insumoP;
        await guardarInsumosPresupuestos();
        await GenerarPDF({
          cliente: presuGuardado.cliente,
          presupuesto: presuGuardado,
          acabados: acabados,
        });
      }
    } catch (error) {
      console.error("Error al guardar Presupuesto:", error);
      throw error;
    } finally {
      setClienteSelected(undefined);
      setInsumoP([]);
      setTotal(0);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View>
        <SectionHeader
          title="Cliente"
          flextext={0.16}
          flexdivider={0.4}
          error={errorCliente}
        />
        <View style={styles.clientContainer}>
          <ComboboxSearch
            items={clientes}
            selectedItem={clienteSelected}
            onItemSelect={setClienteSelected}
            placeholder="Seleccione un Cliente..."
            searchPlaceholder="Buscar Cliente.."
            displayValue={(item) => item.nombre}
            renderItem={(item) => (
              <View style={styles.comboboxItem}>
                <Text style={{ fontWeight: "bold" }}>{item.nombre}</Text>
                <Text style={{ color: "#666", fontSize: 12, marginLeft: 15 }}>
                  {"Contacto: "}
                  {item.contacto}
                </Text>
              </View>
            )}
            error={errorCliente}
          />
          <IconButton
            icon={({ size, color }) => (
              <FontAwesome
                name="plus"
                size={size}
                color={errorCliente ? theme.colors.error : color}
              />
            )}
            rippleColor="tomato"
            onPress={() => setNuevoCliente(!nuevoCliente)}
            style={[
              styles.addButton,
              { borderColor: errorCliente ? theme.colors.error : "black" },
            ]}
          />
        </View>
      </View>

      <View>
        <SectionHeader
          title="Insumos Presupuestados"
          flextext={0.46}
          flexdivider={0.25}
        />
        <View style={styles.listContainer}>
          <FlatList
            data={insumoP}
            keyExtractor={(item) =>
              `${item.cantidad}-${item.insumo.id}-${item.subtotal}`
            }
            renderItem={({ item }) => (
              <Items
                textVariant="labelMedium"
                title={`${item.cantidad} - ${item.aImprimir(acabados)}`}
                onDelete={() => {
                  setId_eliminar(item.id);
                  setDialogEliminar(!dialogEliminar);
                }}
                isDeleting={dialogEliminar}
              />
            )}
          />
        </View>
      </View>
      {total > 0 ? (
        <>
          <View
            style={{
              flexDirection: "row",
              alignSelf: "flex-end",
              margin: 8,
              marginHorizontal: 30,
            }}
          >
            <Text
              variant="titleMedium"
              style={{ textAlign: "right", marginHorizontal: 6 }}
            >
              {" "}
              Total:
            </Text>
            <Text
              variant="titleMedium"
              style={{ textAlign: "right", marginHorizontal: 6, color: "red" }}
            >
              {" "}
              {total.toFixed(2)}
              {" US$"}
            </Text>
          </View>
          <Divider
            style={{
              marginBottom: 10,
              marginHorizontal: 8,
              height: 0.8,
              backgroundColor: "black",
            }}
          />
        </>
      ) : null}

      {insumoP.length > 0 && (
        <View style={styles.buttonsContainer}>
          <Button
            mode="contained"
            onPress={() => {
              guardarPresupuesto();
              console.log("se preciono");
            }}
            icon={() => <FontAwesome name="share" size={24} color={"white"} />}
            style={[styles.button]}
            labelStyle={{ color: "white" }}
          >
            Guardar y Compartir
          </Button>
        </View>
      )}

      <View
        style={{
          flex: 1,
        }}
      >
        <FAB
          icon="plus"
          onPress={() => {
            setAgregarInsumo(true);
          }}
          size="medium"
          color="white"
          style={{
            backgroundColor: theme.colors.primary,
            alignSelf: "flex-end",
            position: "absolute",
            right: 16,
            bottom: 120,
          }}
        />
      </View>

      <NuevoCliente
        visible={nuevoCliente}
        onConfirm={handleInsertarCliente}
        handleDone={() => {}}
        hideModal={() => {
          setNuevoCliente(false);
        }}
      />

      <AgregarInsumo
        visible={agregarInsumo}
        handleClose={handleInsumoPresupuesto}
        handleDone={() => {}}
        hideModal={() => {
          setAgregarInsumo(false);
        }}
      />

      {dialogEliminar ? (
        <DialogComponent
          Title="Eliminar!"
          Content_text="Desea elimiar el producto presupuestado?"
          onCancel={() => {
            setDialogEliminar(false);
          }}
          onConfirm={() => {
            id_eliminar !== null ? handleDeleteInsumoP() : null;
          }}
        />
      ) : null}

      {alertCliente ? (
        <AlertComponent
          Title="Atención!"
          Content_text="Se requiere ingresar un cliente para guardar el presupuesto."
          onCancel={() => setAlertCliente(false)}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  clientContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    margin: 10,
  },
  addButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 40,
    margin: 0,
  },
  listContainer: { height: 300 },
  inputsContainer: {
    height: 150,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  comboboxWrapper: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 300,
  },
  buttonsContainer: {
    // top: "8%"
  },
  button: {
    width: 300,
    alignSelf: "center",
    borderRadius: 40,
    height: 40,
    borderWidth: 1,
  },
  comboboxItem: {
    paddingLeft: 15,
  },
  comboboxName: {
    fontWeight: "bold",
    fontSize: 14,
  },
  comboboxEmail: {
    color: "gray",
    fontSize: 12,
  },
});

export default PresupuestoInsumo;
