import { Acabado } from "../../models/objects/Acabado";
import { Accesorio } from "../../models/objects/Accesorio";
import { Cliente } from "../../models/objects/Cliente";
import { Cortina } from "../../models/objects/Cortina";
import { KitPerfil } from "../../models/objects/KitPerfil";
import { Perfil } from "../../models/objects/Perfil";
import { Serie } from "../../models/objects/Serie";
import { UnidadMedida } from "../../models/objects/UnidadMedida";
import { Vidrio } from "../../models/objects/Vidrio";
import {
  Subtipos_Accesorio_Cort,
  Subtipos_Accesorio_Vent,
} from "../../models/tipos/subtiposAccesorios";
import { TiposAccesorios } from "../../models/tipos/tiposAccesorios";
import { TiposCortina } from "../../models/tipos/tiposCortina";

export function generarClientesDePrueba(): Cliente[] {
  const clientes: Cliente[] = [
    new Cliente(
      1,
      "Constructora Díaz S.A.",
      "Av. Principal 123, Ciudad Jardín",
      "Juan Díaz - jdiaz@constructora.com - 555-1234"
    ),
    new Cliente(
      2,
      "Inmobiliaria Sol Naciente",
      "Calle del Sol 45, Urb. Los Pinos",
      "María González - mgonzalez@solnaciente.com - 555-5678"
    ),
    new Cliente(
      3,
      "Arquitectura & Diseño Moderno",
      "Av. Tecnológica 789, Piso 5",
      "Carlos Mendoza - cmendoza@admoderno.com - 555-9012"
    ),
    new Cliente(
      4,
      "Promotora Viviendas Felices",
      "Boulevard Central 334, Local 12",
      "Ana Torres - atorres@vivfelices.com - 555-3456"
    ),
    new Cliente(
      5,
      "Edificaciones del Norte",
      "Carrera 8 # 23-45, Zona Industrial",
      "Roberto Sánchez - rsanchez@ednorte.com - 555-7890"
    ),
    new Cliente(
      6,
      "Proyectos Urbanos Integrales",
      "Diagonal 56 # 78-90, Oficina 304",
      "Laura Ramírez - lramirez@pui.com - 555-2345"
    ),
  ];

  return clientes;
}

export function serieGenerator(): Serie[] {
  const series: Serie[] = [
    new Serie(1, "20"),
    new Serie(2, "25"),
    new Serie(3, "30"),
  ];
  return series;
}

export function generarUnidadesMedidaDePrueba(): UnidadMedida[] {
  const unidades: UnidadMedida[] = [
    new UnidadMedida(1, "Metro lineal", "M"),
    new UnidadMedida(2, "Metro cuadrado", "M²"),
    new UnidadMedida(3, "Milimetros", "mm"),
    new UnidadMedida(4, "Centímetro", "cm"),
    new UnidadMedida(5, "Unidad", "u"),
    new UnidadMedida(6, "Kilogramos", "Kg"),
  ];

  return unidades;
}

export function cortinasGenerator(): Cortina[] {
  // Datos limpios directamente en formato usable
  const cortinasData = [
    { nombre: "PVC", tipo: TiposCortina.SIN_GUIA, precio: 67.4 },
    { nombre: "De enrollar en PVC", tipo: TiposCortina.H25, precio: 70.5 },
    {
      nombre: "De enrollar en PVC",
      tipo: TiposCortina.MONOBLOCK,
      precio: 90.0,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio blanco",
      tipo: TiposCortina.H25,
      precio: 114.0,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Gris",
      tipo: TiposCortina.H25,
      precio: 114.0,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Marron",
      tipo: TiposCortina.H25,
      precio: 114.0,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Testa di moro",
      tipo: TiposCortina.H25,
      precio: 114.0,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Negro",
      tipo: TiposCortina.H25,
      precio: 114.0,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio blanco",
      tipo: TiposCortina.MONOBLOCK,
      precio: 123.5,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Gris",
      tipo: TiposCortina.MONOBLOCK,
      precio: 123.5,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Marron",
      tipo: TiposCortina.MONOBLOCK,
      precio: 123.5,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Testa di moro",
      tipo: TiposCortina.MONOBLOCK,
      precio: 123.5,
    },
    {
      nombre: "Cajon PVC (blanco)Panel Aluminio Negro",
      tipo: TiposCortina.MONOBLOCK,
      precio: 123.5,
    },
    {
      nombre: "Cajon PVC Foliado Panel Aluminio Golden",
      tipo: TiposCortina.H25,
      precio: 143.9,
    },
    {
      nombre: "Cajon PVC Foliado Panel Aluminio Nogal",
      tipo: TiposCortina.H25,
      precio: 143.9,
    },
    {
      nombre: "Cajon PVC Foliado Panel Aluminio Golden",
      tipo: TiposCortina.MONOBLOCK,
      precio: 158.4,
    },
    {
      nombre: "Cajon PVC Foliado Panel Aluminio Nogal",
      tipo: TiposCortina.MONOBLOCK,
      precio: 158.4,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Negro",
      tipo: TiposCortina.H25,
      precio: 125.7,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Testa di moro",
      tipo: TiposCortina.H25,
      precio: 125.7,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Marron",
      tipo: TiposCortina.H25,
      precio: 125.7,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Gris",
      tipo: TiposCortina.H25,
      precio: 125.7,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Blanco",
      tipo: TiposCortina.H25,
      precio: 125.0,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Negro",
      tipo: TiposCortina.MONOBLOCK,
      precio: 134.0,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Testa di moro",
      tipo: TiposCortina.MONOBLOCK,
      precio: 134.0,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Marron",
      tipo: TiposCortina.MONOBLOCK,
      precio: 134.0,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Gris",
      tipo: TiposCortina.MONOBLOCK,
      precio: 134.0,
    },
    {
      nombre: "Aluminio con Cajon 3+1 Blanco",
      tipo: TiposCortina.MONOBLOCK,
      precio: 134.0,
    },
    {
      nombre: "Tradicional PVC (Lama 50mm)",
      tipo: TiposCortina.PANEL,
      precio: 43.0,
    },
    { nombre: "Mini PVC (Lama 40mm)", tipo: TiposCortina.PANEL, precio: 33.0 },
    {
      nombre: "Aluminio (Lama 45mm) Blanco",
      tipo: TiposCortina.PANEL,
      precio: 67.0,
    },
    {
      nombre: "Aluminio (Lama 45mm) Gris",
      tipo: TiposCortina.PANEL,
      precio: 67.0,
    },
    {
      nombre: "Aluminio (Lama 45mm) Golden",
      tipo: TiposCortina.PANEL,
      precio: 70.0,
    },
    {
      nombre: "Aluminio (Lama 45mm) Nogal",
      tipo: TiposCortina.PANEL,
      precio: 70.0,
    },
    {
      nombre: "Aluminio (Lama 45mm) Marron",
      tipo: TiposCortina.PANEL,
      precio: 70.0,
    },
    {
      nombre: "Aluminio (Lama 45mm) Negro Testa di moro",
      tipo: TiposCortina.PANEL,
      precio: 70.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Blanco",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Gris",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Golden",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Nogal",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Marron",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Negro",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
    {
      nombre: "Aluminio (Lama 56mm) Testa di moro",
      tipo: TiposCortina.PANEL,
      precio: 100.0,
    },
  ];

  // Generar instancias
  return cortinasData.map(
    (data, index) =>
      new Cortina(
        index + 1, // ID autoincremental
        data.nombre,
        data.precio,
        data.tipo
      )
  );
}

export function perfilGenerator(): Perfil[] {
  const perfiles: Perfil[] = [];
  let idCounter = 1;

  // Función auxiliar para crear perfiles
  const addPerfil = (
    nombre: string,
    serieNombre: string,
    gramosMetro: number | null
  ) => {
    const serie = series.find((s) => s.nombre === serieNombre);
    if (!serie) throw new Error(`Serie no encontrada: ${serieNombre}`);

    // Si gramosMetro es null, podrías asignar un valor por defecto o manejarlo de otra forma
    const gramos = gramosMetro !== null ? gramosMetro : 0;

    perfiles.push(new Perfil(idCounter++, nombre, gramos, serie));
  };

  // Obtener las series disponibles
  const series = serieGenerator();

  // Perfiles de la serie 20
  addPerfil("201", "20", 365);
  addPerfil("202", "20", 435);
  addPerfil("204", "20", 510);
  addPerfil("205", "20", 325);
  addPerfil("216", "20", 445);
  addPerfil("hoja mosquitero", "20", 180);
  addPerfil("Riel mosquitero", "20", 136);

  // Perfiles de la serie 25
  addPerfil("2500", "25", 845);
  addPerfil("2501", "25", 575);
  addPerfil("2528", "25", 815);
  addPerfil("4503", "25", 526);
  addPerfil("4504", "25", 385);
  addPerfil("4505", "25", 467);
  addPerfil("4507", "25", 500);
  addPerfil("hoja mosquitero", "25", 345);
  addPerfil("Riel superior mosquitero", "25", 120);
  addPerfil("Riel inferior mosquitero", "25", 175);
  addPerfil("Divisor mosquitero", "25", 395);
  addPerfil("conector", "25", null); // Valor faltante en los datos

  // Perfiles de la serie 30
  addPerfil("308", "30", 600);
  addPerfil("310", "30", 524);
  addPerfil("313", "30", 685);
  addPerfil("314", "30", 685);
  addPerfil("315", "30", 615);
  addPerfil("316", "30", 960);
  addPerfil("317", "30", 525);
  addPerfil("4514", "30", 105);
  addPerfil("sq", "30", 495);

  return perfiles;
}

export function acabadoGenerator(): Acabado[] {
  const acabadosData = [
    { nombre: "Natural Anonizado", precio: 9.4, precio_sq: 11.0 },
    { nombre: "Blanco", precio: 10.8, precio_sq: 12.8 },
    { nombre: "Simil Madera", precio: 13.8, precio_sq: 14.7 },
    { nombre: "Anolock", precio: 12.4, precio_sq: 13.1 },
    { nombre: "Marron Africano", precio: 10.8, precio_sq: 12.8 },
  ];

  const acabados: Acabado[] = [];
  let id = 1;

  for (const data of acabadosData) {
    acabados.push(new Acabado(id++, data.nombre, data.precio, data.precio_sq));
  }

  return acabados;
}

export function vidrioGenerator(): Vidrio[] {
  const datosVidrios = [
    { tipo: "Vidrio", espesor: 3, precio: 16.7 },
    { tipo: "Vidrio", espesor: 4, precio: 19.0 },
    { tipo: "Vidrio", espesor: 5, precio: 23.0 },
    { tipo: "Vidrio", espesor: 6, precio: 26.8 },
    { tipo: "Fantasia", espesor: 4, precio: 22.6 },
    { tipo: "Espejo", espesor: 4, precio: 32.3 },
    { tipo: "Vidrio", espesor: 8, precio: 42.0 },
  ];

  const vidrios: Vidrio[] = [];
  let id = 1; // Auto-incremental

  for (const dato of datosVidrios) {
    // Validación básica de datos
    if (typeof dato.precio !== "number" || dato.precio <= 0) {
      console.error(
        `Precio inválido para ${dato.tipo} ${dato.espesor}mm: ${dato.precio}`
      );
      continue;
    }

    if (typeof dato.espesor !== "number" || dato.espesor <= 0) {
      console.error(`Espesor inválido para ${dato.tipo}: ${dato.espesor}`);
      continue;
    }

    try {
      const vidrio = new Vidrio(id++, dato.tipo, dato.precio, dato.espesor);
      vidrios.push(vidrio);
    } catch (error) {
      console.error(
        `Error al crear instancia para ${dato.tipo} ${dato.espesor}mm:`,
        error
      );
    }
  }

  return vidrios;
}

export function kitPerfilGenerator(): KitPerfil[] {
  const series = serieGenerator();
  const kit: KitPerfil[] = [
    new KitPerfil(1, "Anodizado", series[0], 102),
    new KitPerfil(2, "Anodizado", series[1], 204),
    new KitPerfil(3, "Anodizado", series[2], 183),
  ];
  return kit;
}

export function accesoriosCortinaGenerator(): Accesorio[] {
  // Datos limpios directamente en formato usable
  const accesoriosData = [
    // Accesorios
    {
      nombre: "Enrollador Mini",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 13.5,
    },
    {
      nombre: "Enrollador Mini Embutir",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 13.5,
    },
    {
      nombre: "Pesa cinta con resorte",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 4.0,
    },
    {
      nombre: "Pasa cinta Cajón",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 2.7,
    },
    {
      nombre: "Pasa cinta Inferior",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 2.7,
    },
    {
      nombre: "Topes",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 0.55,
    },
    {
      nombre: "Polea Mini 12",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 3.0,
    },
    {
      nombre: "Testeros 155 (Juego)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 12.6,
    },
    {
      nombre: "Testeros 185 (Juego)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 15.2,
    },
    {
      nombre: "Testero Central 155",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 14.5,
    },
    {
      nombre: "Testero Central 185",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 15.2,
    },
    {
      nombre: "Contera con Púa (Eje de 40)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 2.0,
    },
    {
      nombre: "Rulemán",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 0.87,
    },
    {
      nombre: "Embudos (Juego)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 4.1,
    },
    {
      nombre: "Placa de Contención (Cajón 155, Juego)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 1.3,
    },
    {
      nombre: "Placa de Contención (Cajón 185, Juego)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 1.6,
    },
    {
      nombre: "Taco retráctil",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 4.7,
    },
    {
      nombre: "Taco",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 3.0,
    },
    {
      nombre: "Cinta de algun poliester m",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 1.2,
    },
    {
      nombre: "Cinta para tradicional mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 1.0,
    },
    {
      nombre: "Gavia con ruleman",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 4.2,
    },
    {
      nombre: "Enrollador Tradicional",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 12.6,
    },
    {
      nombre: "Fleje auto anclaje forrado",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 1.6,
    },
    {
      nombre: "Polea de madera con Taco (eje 60)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 7.0,
    },
    {
      nombre: "Taco de madera con pua (eje 60)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 4.5,
    },
    {
      nombre: "Caja de madera p/Enrollador",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 6.5,
    },
    {
      nombre: "Soportes para cortina tradicional (par)",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 6.0,
    },
    {
      nombre: "Pasa cinta Metalico para cortina Trad.",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 4.5,
    },
    {
      nombre: "Eje 60 mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 12.0,
    },
    {
      nombre: "Eje 40 mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.ACCESORIOS,
      precio: 6.5,
    },

    // Guias
    {
      nombre: "Doble guia con felpa mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.GUIAS,
      precio: 21.0,
    },
    {
      nombre: "Guia en aluminio para Monoblock mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.GUIAS,
      precio: 15.0,
    },
    {
      nombre: "Guia en aluminio para sin albanileria mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.GUIAS,
      precio: 9.8,
    },
    {
      nombre: "Guia de Empotrar mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.GUIAS,
      precio: 7.0,
    },

    // Varillas
    {
      nombre: "Varilla mini 40 mm mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 2.5,
    },
    {
      nombre: "Zocalo mini 40 mm mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 3.0,
    },
    {
      nombre: "Varilla tradicional 50mm mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 3.5,
    },
    {
      nombre: "Zocalo tradicional 50mm mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 4.0,
    },
    {
      nombre: "Zocalo Aluminio mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 8.0,
    },
    {
      nombre: "Zocalo Aluminio Color mt lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 8.0,
    },
    {
      nombre: "Varilla de aluminio de 45 mm mt Lineal",
      subtipo: Subtipos_Accesorio_Cort.VARILLAS,
      precio: 4.0,
    },
    {
      nombre: "Motor c/Radio eje 40",
      subtipo: Subtipos_Accesorio_Cort.MOTORES,
      precio: 86.0,
    },
    {
      nombre: "Motor s/Radio eje 40",
      subtipo: Subtipos_Accesorio_Cort.MOTORES,
      precio: 54.0,
    },

    {
      nombre: "Control motor",
      subtipo: Subtipos_Accesorio_Cort.MOTORES,
      precio: 15.0,
    },
    {
      nombre: "Tecla motor",
      subtipo: Subtipos_Accesorio_Cort.MOTORES,
      precio: 8.0,
    },
    {
      nombre: "Motor c/Radio y control eje 40",
      subtipo: Subtipos_Accesorio_Cort.MOTORES,
      precio: 98.0,
    },
    {
      nombre: "Motor s/Radio y tecla eje 40",
      subtipo: Subtipos_Accesorio_Cort.MOTORES,
      precio: 60.0,
    },
  ];
  // Generar instancias de Accesorio
  return accesoriosData.map(
    (data, index) =>
      new Accesorio(
        index + 1, // ID autoincremental
        data.nombre,
        "Cortina", // TipoAccesorio
        data.precio,
        data.subtipo
      )
  );
}

export function accesoriosVentanasGenerator(): Accesorio[] {
  let id = 1;
  const accesorios: Accesorio[] = [];

  // Función auxiliar para agregar accesorios
  const agregarAccesorio = (
    nombre: string,
    subtipo: string,
    precio: number
  ) => {
    accesorios.push(
      new Accesorio(
        id++,
        nombre,
        TiposAccesorios.VENTANA,
        precio,
        subtipo as any // Asumo que SubtipoAccesorioVentana es compatible
      )
    );
  };

  // Mampara
  agregarAccesorio("Ruedas Mampara", Subtipos_Accesorio_Vent.MAMPARA, 2.0);
  agregarAccesorio(
    "Porta Toallero (plastico)",
    Subtipos_Accesorio_Vent.MAMPARA,
    1.0
  );
  agregarAccesorio(
    "Guia Deslizante Mampara",
    Subtipos_Accesorio_Vent.MAMPARA,
    0.6
  );
  agregarAccesorio("Tirador Mampara", Subtipos_Accesorio_Vent.MAMPARA, 0.5);
  agregarAccesorio(
    "Patin deslizamiento Mampara",
    Subtipos_Accesorio_Vent.MAMPARA,
    0.25
  );
  agregarAccesorio(
    "Tirador Aluminio Mampara",
    Subtipos_Accesorio_Vent.MAMPARA,
    1.2
  );
  agregarAccesorio("Acrilico (85x190)", Subtipos_Accesorio_Vent.MAMPARA, 44.0);
  agregarAccesorio("Acrilico (120x190)", Subtipos_Accesorio_Vent.MAMPARA, 61.5);

  // Serie 20
  agregarAccesorio(
    "Tapones Goma Largos (100 ud.) tapa tornillos",
    Subtipos_Accesorio_Vent.SERIE20,
    12.0
  );
  agregarAccesorio("Rueda Comun", Subtipos_Accesorio_Vent.SERIE20, 0.5);
  agregarAccesorio("Rueda Común doble", Subtipos_Accesorio_Vent.SERIE20, 0.7);
  agregarAccesorio(
    "Grapas Amure (100 ud)",
    Subtipos_Accesorio_Vent.SERIE20,
    33.3
  );
  agregarAccesorio(
    "Tornillos (42 x 19) 500 uds.",
    Subtipos_Accesorio_Vent.SERIE20,
    11.0
  );
  agregarAccesorio(
    "Tornillos (42 x 38) 500 uds.",
    Subtipos_Accesorio_Vent.SERIE20,
    17.0
  );
  agregarAccesorio(
    "Tornillos (42 x 50) 250 uds.",
    Subtipos_Accesorio_Vent.SERIE20,
    17.0
  );

  // Serie 25
  agregarAccesorio(
    "Tapones Gomas Largo (Tapa Tornillos 100 ud)",
    Subtipos_Accesorio_Vent.SERIE25,
    16.0
  );
  agregarAccesorio(
    "Ruedas Altas 1 ud. (C/ruleman)",
    Subtipos_Accesorio_Vent.SERIE25,
    1.4
  );
  agregarAccesorio(
    "Ruedas Altas 1 ud. (Simples)",
    Subtipos_Accesorio_Vent.SERIE25,
    0.8
  );
  agregarAccesorio(
    "Ruedas Bajas 1 ud. (Simples)",
    Subtipos_Accesorio_Vent.SERIE25,
    0.7
  );
  agregarAccesorio(
    "Tornillos (48 x 19) 500 uds.",
    Subtipos_Accesorio_Vent.SERIE25,
    16.0
  );
  agregarAccesorio(
    "Tornillos (48 x 38) 250 uds.",
    Subtipos_Accesorio_Vent.SERIE25,
    12.0
  );
  agregarAccesorio(
    "Tornillos (48 x 50) 250 uds.",
    Subtipos_Accesorio_Vent.SERIE25,
    14.0
  );
  agregarAccesorio(
    "Cierre Lateral (zafiro) C/llave",
    Subtipos_Accesorio_Vent.SERIE25,
    20.0
  );
  agregarAccesorio(
    "Cierre Lateral (zafiro) S/llave",
    Subtipos_Accesorio_Vent.SERIE25,
    8.5
  );
  agregarAccesorio(
    "Cierre Forte (manijon) C/llave",
    Subtipos_Accesorio_Vent.SERIE25,
    10.5
  );
  agregarAccesorio(
    "Cierre Forte (manijon) S/llave",
    Subtipos_Accesorio_Vent.SERIE25,
    5.6
  );
  agregarAccesorio(
    "Cierre Guillotina (Camaleon)",
    Subtipos_Accesorio_Vent.SERIE25,
    3.6
  );
  agregarAccesorio("Varilla (100 cm)", Subtipos_Accesorio_Vent.SERIE25, 3.6);

  // Serie 30
  agregarAccesorio(
    "Tapones Goma Redondo (100 ud)",
    Subtipos_Accesorio_Vent.SERIE30,
    13.5
  );
  agregarAccesorio(
    "Pasador de Aplicar 1 ud. (P/ptas Doble)",
    Subtipos_Accesorio_Vent.SERIE30,
    5.5
  );
  agregarAccesorio(
    "Pasador de Embutir 1ud. (c/Varilla)",
    Subtipos_Accesorio_Vent.SERIE30,
    15.0
  );
  agregarAccesorio(
    "Cerradura 1 ud. (Stay) standar",
    Subtipos_Accesorio_Vent.SERIE30,
    18.0
  );
  agregarAccesorio(
    "Cerradura 1 ud. (Seguridad)",
    Subtipos_Accesorio_Vent.SERIE30,
    31.5
  );
  agregarAccesorio(
    "Pomelas 1 ud. Blancas Negras",
    Subtipos_Accesorio_Vent.SERIE30,
    4.5
  );
  agregarAccesorio("Tambor Stay", Subtipos_Accesorio_Vent.SERIE30, 13.5);
  agregarAccesorio(
    "Cerradura Stam (standar)",
    Subtipos_Accesorio_Vent.SERIE30,
    18.0
  );
  agregarAccesorio(
    "NID Starsun (Segurida)",
    Subtipos_Accesorio_Vent.SERIE30,
    23.0
  );
  agregarAccesorio("Manijon Blanco", Subtipos_Accesorio_Vent.SERIE30, 9.5);
  agregarAccesorio(
    "Brazos Laterales Friccion 'juego'",
    Subtipos_Accesorio_Vent.SERIE30,
    11.0
  );
  agregarAccesorio("Aldabilla (tranca)", Subtipos_Accesorio_Vent.SERIE30, 6.5);
  agregarAccesorio("pomelas Acodadas", Subtipos_Accesorio_Vent.SERIE30, 3.6);

  // Accesorios generales
  agregarAccesorio(
    "Rollo Tejado Mosquitero (80 x 30 m)",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    44.0
  );
  agregarAccesorio(
    "Rollo Tejido Mosquitero (120 x 30 m)",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    64.0
  );
  agregarAccesorio(
    "Rollo Tejido Mosquitero (150 x 30 m)",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    104.0
  );
  agregarAccesorio(
    "Rollo Tejido Mosquitero (100 x 30 m)",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    52.5
  );
  agregarAccesorio(
    "Felpilla 7x4.25 1 Rollo",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    45.0
  );
  agregarAccesorio(
    "Burlete Rollo 10 kg",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    48.0
  );
  agregarAccesorio(
    "Silicona Tubo Acida",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    7.5
  );
  agregarAccesorio(
    "Silicona Tubo Neutra",
    Subtipos_Accesorio_Vent.ACCESORIOS,
    8.5
  );

  // Accesorios con múltiples subtipos
  // Protector Desagues (Serie 20 y Serie 25)
  agregarAccesorio("Protector Desagues", Subtipos_Accesorio_Vent.SERIE20, 0.35);
  agregarAccesorio("Protector Desagues", Subtipos_Accesorio_Vent.SERIE25, 0.35);

  // Cubetas (tirador plastico embutir) (Serie 20 y Serie 25)
  agregarAccesorio(
    "Cubetas (tirador plastico embutir)",
    Subtipos_Accesorio_Vent.SERIE20,
    0.82
  );
  agregarAccesorio(
    "Cubetas (tirador plastico embutir)",
    Subtipos_Accesorio_Vent.SERIE25,
    0.82
  );

  // Cierre (Lara plastico) (Serie 20 y Serie 25)
  agregarAccesorio(
    "Cierre (Lara plastico)",
    Subtipos_Accesorio_Vent.SERIE20,
    2.5
  );
  agregarAccesorio(
    "Cierre (Lara plastico)",
    Subtipos_Accesorio_Vent.SERIE25,
    2.5
  );

  // Dispositivo estanquidad (Serie 20 y Serie 25)
  agregarAccesorio(
    "Dispositivo estanquidad",
    Subtipos_Accesorio_Vent.SERIE20,
    0.6
  );
  agregarAccesorio(
    "Dispositivo estanquidad",
    Subtipos_Accesorio_Vent.SERIE25,
    0.6
  );

  // Cerradura Gancho (Serie 25 y Serie 30)
  agregarAccesorio("Cerradura Gancho", Subtipos_Accesorio_Vent.SERIE25, 22.5);
  agregarAccesorio("Cerradura Gancho", Subtipos_Accesorio_Vent.SERIE30, 22.5);

  // Cierre Lara Plastico (Serie 20 y Serie 25)
  agregarAccesorio(
    "Cierre Lara Plastico",
    Subtipos_Accesorio_Vent.SERIE20,
    2.5
  );
  agregarAccesorio(
    "Cierre Lara Plastico",
    Subtipos_Accesorio_Vent.SERIE25,
    2.5
  );

  // Cierre Inyeccion (central) (Serie 20 y Serie 25)
  agregarAccesorio(
    "Cierre Inyeccion (central)",
    Subtipos_Accesorio_Vent.SERIE20,
    1.5
  );
  agregarAccesorio(
    "Cierre Inyeccion (central)",
    Subtipos_Accesorio_Vent.SERIE25,
    1.5
  );

  // Cierre Banderola (Zapito) (Serie 20 y Serie 25)
  agregarAccesorio(
    "Cierre Banderola (Zapito)",
    Subtipos_Accesorio_Vent.SERIE20,
    5.4
  );
  agregarAccesorio(
    "Cierre Banderola (Zapito)",
    Subtipos_Accesorio_Vent.SERIE25,
    5.4
  );

  return accesorios;
}

export function accesoriosGenerator(): Accesorio[] {
  // Obtener accesorios de cortinas
  const accesoriosCortina = accesoriosCortinaGenerator();

  // Obtener accesorios de ventanas
  const accesoriosVentana = accesoriosVentanasGenerator();

  // Ajustar IDs de los accesorios de ventana para que sean secuenciales después de los de cortina
  const accesoriosVentanaAjustados = accesoriosVentana.map((accesorio) => {
    return new Accesorio(
      accesorio.id + accesoriosCortina.length,
      accesorio.tipo,
      accesorio.tipoAccesorio,
      accesorio.precio,
      accesorio.subtipoAccesorio
    );
  });

  // Combinar ambas listas
  return [...accesoriosCortina, ...accesoriosVentanaAjustados];
}

/* export const getAccesoriosPrueba: Accesorio[] = [
  // Accesorios de tipo VENTANA (7)
  new Accesorio(
    1,
    "Kit de instalación para ventana",
    12500,
    TiposAccesorios.VENTANA
  ),
  new Accesorio(2, "Soporte corredizo aluminio", 9800, TiposAccesorios.VENTANA),
  new Accesorio(3, "Juego de herrajes estándar", 7500, TiposAccesorios.VENTANA),
  new Accesorio(4, "Sello perimetral premium", 3200, TiposAccesorios.VENTANA),
  new Accesorio(5, "Mosquitero desmontable", 5400, TiposAccesorios.VENTANA),
  new Accesorio(6, "Topes de seguridad", 1800, TiposAccesorios.VENTANA),
  new Accesorio(7, "Manijas de diseño", 6200, TiposAccesorios.VENTANA),

  // Accesorios de tipo CORTINA (7)
  new Accesorio(8, "Rieles telescópicos", 11200, TiposAccesorios.CORTINA),
  new Accesorio(9, "Carritos corredizos", 4500, TiposAccesorios.CORTINA),
  new Accesorio(10, "Banda de anclaje", 3800, TiposAccesorios.CORTINA),
  new Accesorio(11, "Juego de ganchos", 2900, TiposAccesorios.CORTINA),
  new Accesorio(12, "Guías laterales", 6700, TiposAccesorios.CORTINA),
  new Accesorio(13, "Soportes de techo", 5300, TiposAccesorios.CORTINA),
  new Accesorio(14, "Cordón de control", 4100, TiposAccesorios.CORTINA),
]; */
