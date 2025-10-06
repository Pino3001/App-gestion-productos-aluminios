// GenerarPDF.tsx
import { Alert, Image, Platform } from "react-native";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { Asset } from "expo-asset";
import { Cliente } from "../models/objects/Cliente";
import { InsumoPresupuesto } from "../models/objects/InsumoPresupuesto";
import { Presupuesto } from "../models/objects/Presupuesto";
import { Acabado } from "../models/objects/Acabado";
import { iva } from "../utils/variables/constantesGlobales";

interface pdfProps {
  cliente: Cliente;
  presupuesto: Presupuesto;
  acabados: Acabado[];
}
const loadImageAsBase64 = async (imageModule: number) => {
  try {
    const asset = Asset.fromModule(imageModule);

    // Descargar el asset si no está disponible localmente
    if (!asset.localUri) {
      await asset.downloadAsync();
    }

    if (asset.localUri) {
      // Normalizar el URI para Android
      const normalizedUri =
        Platform.OS === "android"
          ? asset.localUri.replace("file:/", "file:///")
          : asset.localUri;

      // Crear ruta temporal única
      const tempFileName = `temp_${Date.now()}_${asset.name}`;
      const tempPath = `${FileSystem.cacheDirectory}${tempFileName}`;

      // Copiar a ubicación temporal
      await FileSystem.copyAsync({
        from: normalizedUri,
        to: tempPath,
      });

      // Leer como base64
      const base64 = await FileSystem.readAsStringAsync(tempPath, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Eliminar inmediatamente después de usar
      await FileSystem.deleteAsync(tempPath, { idempotent: true });

      return `data:${asset.type || "image/png"};base64,${base64}`;
    }

    // Fallback para desarrollo
    const source = Image.resolveAssetSource(imageModule);
    return source.uri || "";
  } catch (error) {
    console.error("Error cargando imagen:", error);
    return "";
  }
};

const cleanImageCache = async (daysToKeep: number = 1) => {
  try {
    if (!FileSystem.cacheDirectory) {
      throw new Error("FileSystem.cacheDirectory is null");
    }
    const files = await FileSystem.readDirectoryAsync(
      FileSystem.cacheDirectory
    );
    const currentTime = Date.now();

    const cleanupPromises = files.map(async (file) => {
      if (file.match(/\.(jpg|jpeg|png|gif|bmp|temp_)/i)) {
        const filePath = `${FileSystem.cacheDirectory}${file}`;
        const fileInfo = await FileSystem.getInfoAsync(filePath);

        if (fileInfo.exists) {
          // Borrar archivos temporales antiguos (mayores a daysToKeep días)
          const fileAgeDays =
            (currentTime - fileInfo.modificationTime) / (1000 * 60 * 60 * 24);
          if (file.startsWith("temp_") || fileAgeDays > daysToKeep) {
            await FileSystem.deleteAsync(filePath, { idempotent: true });
          }
        }
      }
    });

    await Promise.all(cleanupPromises);
    console.log("Limpieza de caché completada");
  } catch (error) {
    console.warn("Error durante la limpieza de caché:", error);
  }
};

const PDF_SUBFOLDER = `${FileSystem.cacheDirectory}PresupuestosPDF/`;

const crearSubCarpeta = async () => {
  try {
    const dirInfo = await FileSystem.getInfoAsync(PDF_SUBFOLDER);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(PDF_SUBFOLDER, {
        intermediates: true,
      });
      console.log("📁 Carpeta de PDFs creada:", PDF_SUBFOLDER);
    }
  } catch (error) {
    console.error("Error al crear carpeta:", error);
    throw error;
  }
};

const cleanPDFsSubCarpeta = async (mantenerUltimos = 5) => {
  try {
    // Verificar si la carpeta existe
    const folderInfo = await FileSystem.getInfoAsync(PDF_SUBFOLDER);
    if (!folderInfo.exists) return;

    //Listar todos los archivos PDF
    const files = await FileSystem.readDirectoryAsync(PDF_SUBFOLDER);
    const pdfFiles = files.filter((file) => file.endsWith(".pdf"));

    // Ordenar por fecha (más reciente primero)
    pdfFiles.sort((a, b) => {
      const aTimePart = a.split("_").pop();
      const bTimePart = b.split("_").pop();
      const aTime = aTimePart ? aTimePart.replace(".pdf", "") : "0";
      const bTime = bTimePart ? bTimePart.replace(".pdf", "") : "0";
      return parseInt(bTime) - parseInt(aTime); // Orden descendente
    });

    // Borrar archivos excedentes
    if (mantenerUltimos > 0 && pdfFiles.length > mantenerUltimos) {
      const filesToDelete = pdfFiles.slice(mantenerUltimos);
      await cleanImageCache();
      for (const file of filesToDelete) {
        await FileSystem.deleteAsync(`${PDF_SUBFOLDER}${file}`);
        console.log(`🧹 Eliminado PDF antiguo: ${file}`);
      }
    }

    console.log(
      `✅ Carpeta limpia. Se conservan los ${mantenerUltimos} PDFs más recientes.`
    );
  } catch (error) {
    console.error("❌ Error al limpiar la carpeta:", error);
  }
};

export const GenerarPDF = async ({
  cliente,
  presupuesto,
  acabados,
}: pdfProps) => {
  const [logo_empresa] = await Promise.all([
    loadImageAsBase64(require("../../assets/logo sin fondo.png")),
  ]);

  const renderField = (label: string, value: string | null | undefined) => {
    if (!value) return "";
    return `
    <strong>${label}:</strong>
    ${value}<br />
  `;
  };

  const calculo_iva = (total: number): number => {
    const precio_sin_iva = total / (1 + iva);
    return total - precio_sin_iva;
  };

  const subtotal_sin_iva = (total: number): number => {
    const precio_sin_iva = total / (1 + iva);
    return precio_sin_iva;
  };

  const iva_total = (): number => {
    const total = presupuesto.precioTotal;
    const precio_sin_iva = total / (1 + iva);
    return total - precio_sin_iva;
  };

  const total_sin_iva = (): number => {
    const total = presupuesto.precioTotal;
    const precio_sin_iva = total / (1 + iva);
    return precio_sin_iva;
  };

  /*   const formatCurrency = (value: number) => {
    const rounded = Math.round(value * 10) / 10;
    if (currency.tipo === 'peso') {
      return `${(rounded * currency.multiplicador).toFixed(0)} ${currency.affix}`;
    }
    return `${(rounded * currency.multiplicador).toFixed(1)} ${currency.affix}`;
  }; */

  const html = `
<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Presupuesto P-${presupuesto.id}</title>
  <style>
    body {
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      margin: 20px;
      background: #f4f7fa;
      color: #333;
    }

    h1 {
      font-size: 24px;
      color: #2c3e50;
      border-bottom: 3px solid #3498db;
      padding-bottom: 10px;
      margin-bottom: 30px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      page-break-inside: avoid;
      break-inside: auto;
    }

    th {
      background-color: #052d47;
      border-bottom: 1px solid #052d47;
      color: white;
      padding: 4px;
      text-align: center;
      font-size: 16px;
    }

    .tituloProd {
      text-align: left;
      padding-left: 12px;
      width: 50%;
    }

    td {
      padding: 10px;
            border-bottom: 1px solid #052d47;
      text-align: center;
    }

    .labelProd {
      text-align: left;
      width: 35%;
    }

    .cantidad-col {
      width: 2%;
    }

    .currency {
      width: 15%;
      text-align: right;
      font-weight: bold;
      font-size: 16px;
      font-family: "Courier New", monospace;
      white-space: nowrap;
    }

    tr {
      background-color: #dfdfe2ec;
    page-break-inside: avoid; 
    page-break-after: auto;
    }

    tr:nth-child(even) {
      background-color: #f4f7fa;
    }

    strong {
      color: #fff;
    }

    .fecha-valido td {
      background-color: #155580;
      color: #fff;
      font-weight: bold;
      border: none;
      padding: 10px 15px;
    }

    .divider {
      height: 4px;
      background: linear-gradient(to right, #155580, #f1c40f);
      border: none;
      margin: 40px 0 30px;
    }

    .total-table {
      margin-top: 10px;
      background-color: #f4f7fa;
      color: #052d47;
      margin-left: auto;
    }

    .total-row {
      border: none;
      padding: 4px 0;
    }

    .total-label {
      background-color: #f4f7fa;
      color: #2c3e50;
      text-align: right;
      font-size: 18px;
      font-weight: bold;
      width: 80%;
      border: none;
    }

    .total-iva {
      background-color: #f4f7fa;
      color: #2c3e50;
      font-weight: bold;
      text-align: right;
      width: 20%;
      font-family: "Courier New", monospace;
      font-size: 18px;
    }

    .total-value {
      background-color: #f1c40f;
      color: #2c3e50;
      font-weight: bold;
      text-align: right;
      width: 20%;
      font-family: "Courier New", monospace;
      font-size: 18px;
    }

    .logo-clientes {
      display: flex;
      background: #052d47;
      align-items: flex-start;
      width: 100%;
      gap: 20px;
      margin-bottom: 0px;
    }

    .logo {
      width: 255px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .clientes {
      display: flex;
      flex: 1;
      justify-content: space-between;
      gap: 20px;
      background: #052d47;
      padding: 20px;
      margin-top: 30px;
    }

    .cliente {
      flex: 1;
      background: #052d47;
      color: #fff;
      padding: 15px;
    }

    .presupuestos {
      margin: 30px 0;
      border-left: 1px solid #155580;
      border-right: 1px solid #155580;
    }

  </style>
</head>

<body>
    <h1>
    </h1>
  <div class="logo-clientes">
    <img src="${logo_empresa}" alt="Logo" class="logo" />

    <div class="clientes">
          <div class="cliente">
        <strong>A-1 Glass</strong>
        <br />
        <strong>RUT: </strong>
        xxxxxxxxx<br />
        <strong>Direccion: </strong>
        xxxxxxxxx<br />
        xxxxxxxxxx <br />
        <strong>Tel: </strong>
         xxxxxxxxx<br />
        <strong>Cel: </strong>
         xxxxxxxxx<br />
        <strong>eMail: </strong>
        xxxxxxxxxxxxx<br />
      </div>
      <div class="cliente">
        <strong>Cliente:</strong>
        ${cliente.nombre}<br />
        ${renderField("Direccion", cliente.direccion)}
        ${renderField("Contacto", cliente.contacto)}
        ${renderField("RUT", cliente.rut)}
      </div>

    </div>
  </div>

  <div class="fecha-valido">
    <table>
      <tr>
        <td>
          Fecha: ${presupuesto.fecha.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
          })}
        </td>
        <td>
          Válido hasta: ${new Date(
            presupuesto.fecha.getTime() + 30 * 24 * 60 * 60 * 1000
          ).toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
          })}
        </td>
      </tr>
    </table>
  </div>

  <div class="presupuestos">
    <table>
      <thead>
        <tr>
          <th class="tituloProd">Productos</th>
          <th>Uds.</th>
          <th>Precio un.</th>
          <th>Subtotal (sin IVA)</th>
          <th>IVA (22%)</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${presupuesto.items
          ?.map(
            (item) => `
        <tr>
          <td class="labelProd">${item.aImprimir(acabados)}</td>
          <td class="cantidad-col">${item.cantidad}</td>
          <td class="currency">${item.subtotal?.toFixed(1)} U$S</td>
          <td class="currency">${subtotal_sin_iva(
            (item.subtotal || 1) * item.cantidad
          ).toFixed(1)} U$S</td>
          <td class="currency">${calculo_iva(
            (item.subtotal || 1) * item.cantidad
          ).toFixed(1)} US$</td>
          <td class="currency">${((item.subtotal || 1) * item.cantidad).toFixed(
            1
          )} U$S</td>
        </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  </div>

  <table class="total-table">
    <thead class="total-row">
      <th class="total-label">
        </td>
      <th class="total-head"> Costos Totales </td>
    </thead>
    <tbody>
      <tr>
        <td class="total-label">Subtotal : </td>
        <td class="total-iva">${total_sin_iva().toFixed(2)} US$ </td>
      </tr>
      <tr>
        <td class="total-label">IVA : </td>
        <td class="total-iva">${iva_total().toFixed(2)} US$ </td>
      </tr>
      <tr>
        <td class="total-label">TOTAL : </td>
        <td class="total-value">${presupuesto.precioTotal.toFixed(2)} US$</td>
      </tr>
    </tbody>
  </table>

  <hr class="divider" />
</body>

</html>
`;

  try {
    await Promise.all([crearSubCarpeta(), cleanPDFsSubCarpeta(5)]);

    // Generar PDF directamente en la ubicación final
    const nombreClienteLimpio = cliente.nombre.replace(/[^a-zA-Z0-9]/g, "_");
    const newFileName = `${PDF_SUBFOLDER}Presupuesto_${nombreClienteLimpio}_${new Date().getFullYear()}.pdf`;

    // Generar PDF directamente en la ubicación deseada
    const { uri } = await Print.printToFileAsync({
      html,
      width: 695,
      height: 942,
      base64: false,
    });

    // Renombrar/mover el archivo
    await FileSystem.moveAsync({
      from: uri,
      to: newFileName,
    });

    // Verificar que el archivo existe
    const fileInfo = await FileSystem.getInfoAsync(newFileName);
    if (!fileInfo.exists) {
      throw new Error("El archivo PDF no se creó correctamente");
    }

    // Compartir
    await Sharing.shareAsync(newFileName, {
      mimeType: "application/pdf",
      dialogTitle: "Compartir Presupuesto",
      UTI: "com.adobe.pdf",
    });

    console.log("✅ PDF guardado en:", newFileName);
    return newFileName;
  } catch (error) {
    if ((error as Error).message.includes("Another share request")) {
      console.warn("Por favor espera a que termine la compartición actual");
      Alert.alert(
        "Espera",
        "Por favor espera a que termine la compartición actual antes de intentar nuevamente"
      );
    } else {
      console.error("❌ Error crítico:", error);
      throw error;
    }
  }
};
