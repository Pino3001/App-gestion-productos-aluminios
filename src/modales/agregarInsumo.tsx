import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Modal, Portal, Text, useTheme } from "react-native-paper";
import SectionHeader from "../componentes/UIcomponente/SectionHeader";
import Combobox from "../componentes/UIcomponente/Combobox";
import { useEffect, useState } from "react";
import { useBD } from "../utils/context/DBcontext";
import { Insumo } from "../models/objects/Insumo";
import PerfilSection from "../componentes/secciones_agregar/PerfilSection";
import ComboBoxDemo from "../componentes/UIcomponente/comboboxdemo";
import { Perfil } from "../models/objects/Perfil";
import { InsumoPresupuesto } from "../models/objects/InsumoPresupuesto";
import { Acabado } from "../models/objects/Acabado";
import VidrioSection from "../componentes/secciones_agregar/VidrioSection";
import {
  TipoInsumo,
  tiposInsumo,
} from "../models/interfaces_presupuesto/PresupuestosInsumos";
import CortinaSection from "../componentes/secciones_agregar/CortinasSection";
import AccesoriosVentanaSection from "../componentes/secciones_agregar/AccesorioVentanaSection";
import AccesoriosCortinaSection from "../componentes/secciones_agregar/AccesoriosCortinaSection";
import KitPerfilesSection from "../componentes/secciones_agregar/KitPerfilesSection";

interface AgregarInsumoProps {
  handleDone: () => void;
  handleClose: (ip: InsumoPresupuesto) => void;
  visible: boolean;
  hideModal: () => void;
}

const AgregarInsumo = ({
  handleDone,
  handleClose,
  visible,
  hideModal,
}: AgregarInsumoProps) => {
  const theme = useTheme();
  const { stateBD } = useBD();
  const {
    perfiles,
    series,
    acabados,
    vidrios,
    cortinas,
    accesorios,
    kitPerfiles,
  } = stateBD;
  const [tiposInsumos] = useState<TipoInsumo[]>(tiposInsumo);
  const [selectedItems, setSelectedItems] = useState<TipoInsumo>(tiposInsumos[0]);


/*   useEffect(() => {
    setSelectedItems(tiposInsumos[0]);
  }, [visible]); */

  const crearInsumoPresupuesto = (ip: InsumoPresupuesto) => {
    handleClose(ip);
    hideModal();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={hideModal}
        contentContainerStyle={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}
        style={styles.modalFondo}
      >
        <SectionHeader
          title="Agregar Insumo"
          fontsize={18}
          flextext={0.46}
          flexdivider={0.25}
          marginTop={10}
        />
        <Combobox
          label="Insumos"
          displayValue={(item) => item.tipo}
          onItemSelect={setSelectedItems}
          value={selectedItems}
          styles={{
            altura: 40,
            ancho: 300,
            marginTop: 10,
            menuHeight: 400,
          }}
          items={tiposInsumos}
          renderItem={(item) => <Text style={{ height: 30 }}>{item.tipo}</Text>}
        />
        {selectedItems?.tipo === "Perfiles" && (
          <>
            <SectionHeader
              title="Detalle Perfiles"
              marginTop={10}
              flexdivider={0.3}
              flextext={0.36}
            />
            <PerfilSection
              series={series}
              acabados={acabados}
              perfiles={perfiles}
              onSave={crearInsumoPresupuesto}
            />
          </>
        )}
        {selectedItems?.tipo === "Vidrios" && (
          <>
            <SectionHeader
              title="Detalle Vidrios"
              marginTop={25}
              flexdivider={0.3}
              flextext={0.36}
            />
            <VidrioSection vidrios={vidrios} onSave={crearInsumoPresupuesto} />
          </>
        )}
        {selectedItems?.tipo === "Cortinas" && (
          <>
            <SectionHeader
              title="Detalle Cortinas"
              marginTop={25}
              flexdivider={0.3}
              flextext={0.36}
            />
            <CortinaSection
              cortinas={cortinas}
              onSave={crearInsumoPresupuesto}
            />
          </>
        )}
        {selectedItems?.tipo === "Accesorios Ventana" && (
          <>
            <SectionHeader
              title="Detalle Accesorios Ventana"
              marginTop={25}
              flexdivider={0.2}
              flextext={0.56}
            />
            <AccesoriosVentanaSection
              accesorios={accesorios}
              onSave={crearInsumoPresupuesto}
            />
          </>
        )}
        {selectedItems?.tipo === "Accesorios Cortina" && (
          <>
            <SectionHeader
              title="Detalle Accesorios Cortina"
              marginTop={25}
              flexdivider={0.2}
              flextext={0.56}
            />
            <AccesoriosCortinaSection
              accesorios={accesorios}
              onSave={crearInsumoPresupuesto}
            />
          </>
        )}
        {selectedItems?.tipo === "Kit Perfiles" && (
          <>
            <SectionHeader
              title="Detalle Kit de Perfiles"
              marginTop={25}
              flexdivider={0.25}
              flextext={0.46}
            />
            <KitPerfilesSection
              kit={kitPerfiles}
              series={series}
              acabados={acabados}
              onSave={crearInsumoPresupuesto}
            />
          </>
        )}
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modalFondo: {},
  container: {
    flex: 0.8,
    width: "95%",
    justifyContent: "flex-start",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 8,
    borderColor: "black",
    borderWidth: 0.4,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
});
export default AgregarInsumo;
