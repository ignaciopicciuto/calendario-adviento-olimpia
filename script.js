// ========================================
// IMPERIO ECONÓMICO
// SISTEMA COMPLETO + PATRIMONIO Y SUBASTAS
// ========================================


// ========================================
// 1. VARIABLES PRINCIPALES
// ========================================

let dinero = 100;
let dineroAcumulado = 100;

let ingresosPorSegundo = 0;
let ingresosBrutosPorSegundo = 0;
let gastosOperativosPorSegundo = 0;

let nivel = 1;
let experiencia = 0;
let experienciaNecesaria = 100;

let multiplicadorGeneral = 1;

// Bonificadores de mejoras especiales
let ingresoPorClic = 1;
let porcentajeIngresoPorClic = 0;
let multiplicadorSueldos = 1;
let multiplicadorCostoNegocios = 1;
let multiplicadorXP = 1;
let multiplicadorBolsa = 1;
let capacidadExtraEmpleados = 0;

// Variables del sistema financiero avanzado
let impuestosPorSegundo = 0;
let cuotaPrestamosPorSegundo = 0;
let deudaTotalPendiente = 0;

// Variables de Patrimonio y Prestigio
let prestigio = 0;
let inventarioPatrimonio = [];
let filtroPatrimonioActual = "todos";
let tendenciaMercadoLujo = {
    auto: 1.0,
    propiedad: 1.0,
    especial: 1.0
};
let subastaActiva = null;
let intervaloSubastaID = null;

const CATALOGO_LUJO = [
    {
        id: "deportivo_urbano",
        nombre: "Coupé Deportivo GT",
        icono: "🚗",
        tipo: "auto",
        rareza: "Estándar",
        precioBase: 25000,
        mantenimiento: 120,
        apreciacion: 0.015,
        costoRestauracion: 8000,
        multRestaurado: 1.35,
        prestigio: 10
    },
    {
        id: "departamento_centro",
        nombre: "Penthouse Céntrico",
        icono: "🏙️",
        tipo: "propiedad",
        rareza: "Estándar",
        precioBase: 120000,
        mantenimiento: 450,
        apreciacion: 0.02,
        costoRestauracion: 35000,
        multRestaurado: 1.4,
        prestigio: 35
    },
    {
        id: "clasico_67",
        nombre: "Mustang Fastback 1967",
        icono: "🏎️",
        tipo: "auto",
        rareza: "Clásico",
        precioBase: 350000,
        mantenimiento: 1200,
        apreciacion: 0.035,
        costoRestauracion: 110000,
        multRestaurado: 1.65,
        prestigio: 90
    },
    {
        id: "mansion_bosque",
        nombre: "Mansión del Lago",
        icono: "🏡",
        tipo: "propiedad",
        rareza: "Clásico",
        precioBase: 1500000,
        mantenimiento: 5500,
        apreciacion: 0.03,
        costoRestauracion: 450000,
        multRestaurado: 1.55,
        prestigio: 250
    },
    {
        id: "hypercar_edicion",
        nombre: "Hypercar V12 Prototipo",
        icono: "🏁",
        tipo: "auto",
        rareza: "Edición Limitada",
        precioBase: 4800000,
        mantenimiento: 18000,
        apreciacion: 0.048,
        costoRestauracion: 1400000,
        multRestaurado: 1.75,
        prestigio: 600
    },
    {
        id: "yate_lujo",
        nombre: "Megayate Oceánico 70m",
        icono: "🛥️",
        tipo: "especial",
        rareza: "Edición Limitada",
        precioBase: 15000000,
        mantenimiento: 52000,
        apreciacion: 0.04,
        costoRestauracion: 4000000,
        multRestaurado: 1.6,
        prestigio: 1400
    },
    {
        id: "mansion_costa",
        nombre: "Villa Privada en Mónaco",
        icono: "🏰",
        tipo: "propiedad",
        rareza: "Histórica",
        precioBase: 45000000,
        mantenimiento: 140000,
        apreciacion: 0.055,
        costoRestauracion: 12000000,
        multRestaurado: 1.85,
        prestigio: 3500
    },
    {
        id: "jet_privado",
        nombre: "Jet Privado Intercontinental",
        icono: "🛩️",
        tipo: "especial",
        rareza: "Histórica",
        precioBase: 90000000,
        mantenimiento: 280000,
        apreciacion: 0.05,
        costoRestauracion: 25000000,
        multRestaurado: 1.8,
        prestigio: 7500
    }
];

const opcionesPrestamos = [
    {
        id: "pyme",
        nombre: "🏦 Microcrédito PyME",
        monto: 2500,
        interes: 0.20,
        duracionSegundos: 120,
        nivelNecesario: 1
    },
    {
        id: "comercial",
        nombre: "🏢 Crédito Comercial",
        monto: 35000,
        interes: 0.25,
        duracionSegundos: 175,
        nivelNecesario: 4
    },
    {
        id: "industrial",
        nombre: "🏭 Préstamo Industrial",
        monto: 500000,
        interes: 0.30,
        duracionSegundos: 260,
        nivelNecesario: 9
    },
    {
        id: "corporativo",
        nombre: "🌎 Financiamiento Corporativo",
        monto: 15000000,
        interes: 0.35,
        duracionSegundos: 405,
        nivelNecesario: 18
    }
];

let prestamosActivos = [];

const escudosFiscales = [
    {
        id: "contabilidad",
        nombre: "📒 Estudio Contable",
        descripcion: "Optimiza declaraciones mensuales. Reduce los impuestos un 15%.",
        precio: 5000,
        nivelNecesario: 3,
        reduccion: 0.15,
        comprado: false
    },
    {
        id: "reinversion",
        nombre: "🏗️ Ley de Reinversión",
        descripcion: "Deduce expansión de sucursales. Reduce los impuestos un 20%.",
        precio: 75000,
        nivelNecesario: 8,
        reduccion: 0.20,
        comprado: false
    },
    {
        id: "zona_franca",
        nombre: "🚢 Parque Industrial Zona Franca",
        descripcion: "Exención aduanera y tributaria. Reduce los impuestos un 20%.",
        precio: 1500000,
        nivelNecesario: 15,
        reduccion: 0.20,
        comprado: false
    },
    {
        id: "holding_offshore",
        nombre: "🏛️ Holding Financiero Internacional",
        descripcion: "Estructura tributaria global. Reduce los impuestos otro 20%.",
        precio: 50000000,
        nivelNecesario: 25,
        reduccion: 0.20,
        comprado: false
    }
];


// ========================================
// 2. SISTEMA DE RENACIMIENTO
// ========================================

let renacimientos = 0;

const costoBaseRenacimiento = 500000;

let multiplicadorRenacimiento = 1;

function obtenerDescuentoInteresPorPrestigio() {
    // Cada 100 pts de prestigio baja 2% el interés de préstamos, hasta un máximo de 50% de descuento
    return Math.min(0.50, Math.floor(prestigio / 100) * 0.02);
}

function obtenerBonoRenacimientoPorPrestigio() {
    // Cada 500 pts de prestigio suma +5% extra al multiplicador de renacimiento
    return Math.floor(prestigio / 500) * 0.05;
}

function recalcularMultiplicadorRenacimiento() {
    multiplicadorRenacimiento = 1 + (renacimientos * 0.25) + obtenerBonoRenacimientoPorPrestigio();
}


// ========================================
// 3. TIPOS DE EMPLEADOS
// ========================================

const tiposEmpleados = [
    {
        nombre: "👷 Ayudante",
        precio: 100,
        sueldo: 0.10,
        bonificacion: 0.10
    },
    {
        nombre: "🔧 Operario",
        precio: 500,
        sueldo: 0.30,
        bonificacion: 0.20
    },
    {
        nombre: "⭐ Especialista",
        precio: 2500,
        sueldo: 1,
        bonificacion: 0.35
    },
    {
        nombre: "👔 Supervisor",
        precio: 10000,
        sueldo: 3,
        bonificacion: 0.50
    }
];


// ========================================
// 4. TIPOS DE GERENTES
// ========================================

const tiposGerentes = [
    {
        nombre: "👔 Gerente junior",
        precio: 5000,
        sueldo: 2,
        bonificacion: 0.25
    },
    {
        nombre: "💼 Gerente ejecutivo",
        precio: 25000,
        sueldo: 8,
        bonificacion: 0.50
    },
    {
        nombre: "🏆 Director general",
        precio: 100000,
        sueldo: 25,
        bonificacion: 1
    }
];


// ========================================
// 5. CREACIÓN DE NEGOCIOS
// ========================================

function crearNegocio(nombre, descripcion, precio, ingreso, nivelNecesario, mejoraNombre) {

    return {
        nombre,
        descripcion,
        precio,
        precioInicial: precio,
        ingreso,
        cantidad: 0,
        multiplicador: 1,
        nivelNecesario,
        mejoraComprada: false,
        empleados: [0, 0, 0, 0],
        gerentes: [false, false, false],

        mejora: {
            nombre: mejoraNombre,
            precio: precio * 4,
            multiplicador: 2
        }
    };

}


// ========================================
// 6. LISTA DE NEGOCIOS
// ========================================

const negocios = [

    crearNegocio(
        "🥤 Puesto de limonada",
        "Tu primer pequeño negocio.",
        50, 1, 1,
        "Recetas mejoradas"
    ),

    crearNegocio(
        "🥖 Panadería",
        "Producción artesanal de alimentos.",
        250, 5, 2,
        "Hornos industriales"
    ),

    crearNegocio(
        "🏪 Kiosco",
        "Un comercio de barrio.",
        1000, 15, 3,
        "Ampliación de inventario"
    ),

    crearNegocio(
        "🛒 Supermercado",
        "Un negocio de gran escala.",
        10000, 100, 5,
        "Cajas automáticas"
    ),

    crearNegocio(
        "🏭 Fábrica",
        "Producción industrial.",
        100000, 750, 8,
        "Maquinaria avanzada"
    ),

    crearNegocio(
        "💻 Empresa tecnológica",
        "Innovación y desarrollo.",
        1000000, 5000, 12,
        "Inteligencia artificial"
    ),

    crearNegocio(
        "🍽️ Restaurante",
        "Un establecimiento gastronómico.",
        2500000, 12000, 14,
        "Cocina profesional"
    ),

    crearNegocio(
        "🏋️ Gimnasio",
        "Un centro de entrenamiento y bienestar.",
        4000000, 18000, 16,
        "Equipamiento profesional"
    ),

    crearNegocio(
        "🎮 Empresa de videojuegos",
        "Desarrollá y comercializá videojuegos.",
        8000000, 35000, 18,
        "Motor gráfico avanzado"
    ),

    crearNegocio(
        "🎬 Cine",
        "Una cadena de salas cinematográficas.",
        15000000, 65000, 20,
        "Proyección de última generación"
    ),

    crearNegocio(
        "🎭 Teatro",
        "Espectáculos y producciones artísticas.",
        25000000, 100000, 22,
        "Gran sala de espectáculos"
    ),

    crearNegocio(
        "🏨 Hotel",
        "Un establecimiento de alojamiento turístico.",
        50000000, 200000, 24,
        "Ampliación de habitaciones"
    ),

    crearNegocio(
        "🚗 Concesionaria",
        "Compra y venta de vehículos.",
        100000000, 400000, 26,
        "Sucursal de lujo"
    ),

    crearNegocio(
        "🍴 Cadena de restaurantes",
        "Una red de restaurantes en expansión.",
        200000000, 800000, 28,
        "Expansión internacional"
    ),

    crearNegocio(
        "🚚 Empresa de logística",
        "Transporte y distribución de mercancías.",
        400000000, 1500000, 30,
        "Flota de transporte avanzada"
    ),

    crearNegocio(
        "📺 Canal de televisión",
        "Producción y distribución de contenidos.",
        800000000, 3000000, 32,
        "Estudios de alta definición"
    ),

    crearNegocio(
        "🏗️ Constructora",
        "Desarrollo de edificios y grandes obras.",
        1500000000, 6000000, 34,
        "Maquinaria de construcción"
    ),

    crearNegocio(
        "🎢 Parque de diversiones",
        "Un gran complejo de entretenimiento.",
        3000000000, 12000000, 36,
        "Nuevas atracciones"
    ),

    crearNegocio(
        "🖥️ Empresa de software",
        "Desarrollo de programas y soluciones digitales.",
        6000000000, 25000000, 38,
        "Plataforma tecnológica propia"
    ),

    crearNegocio(
        "🛢️ Empresa petrolera",
        "Extracción y comercialización de energía.",
        12000000000, 50000000, 40,
        "Infraestructura energética"
    ),

    crearNegocio(
        "✈️ Aerolínea",
        "Transporte aéreo de pasajeros y mercancías.",
        25000000000, 100000000, 42,
        "Flota internacional"
    ),

    crearNegocio(
        "🏦 Banco",
        "Una entidad financiera de gran escala.",
        50000000000, 200000000, 45,
        "Red bancaria internacional"
    )

];


// ========================================
// 7. SISTEMA DE LOGROS Y PROGRESIÓN
// ========================================

let logrosReclamados = [];
let etapaActual = 1;

const logrosEmpresariales = [
    {
        id: "primer_paso",
        titulo: "🥤 Primer emprendimiento",
        descripcion: "Comprá tu primer Puesto de limonada.",
        condicion: () => negocios[0].cantidad >= 1,
        progresoTexto: () => `Puestos de limonada: ${negocios[0].cantidad} / 1`,
        recompensas: { dinero: 500, xp: 50 },
        textoRecompensa: "💰 $500 + 📚 50 XP"
    },
    {
        id: "equipo_inicial",
        titulo: "👷 Primer equipo de trabajo",
        descripcion: "Contratá 5 empleados en total entre tus empresas.",
        condicion: () => negocios.reduce((s, n) => s + contarEmpleados(n), 0) >= 5,
        progresoTexto: () => `Empleados: ${negocios.reduce((s, n) => s + contarEmpleados(n), 0)} / 5`,
        recompensas: { dinero: 1500, empleado: { negocio: 0, tipo: 0, cantidad: 3 } },
        textoRecompensa: "💰 $1.500 + 👷 3 Ayudantes en Limonada"
    },
    {
        id: "comercio_local",
        titulo: "🥖 Comercio establecido",
        descripcion: "Alcanzá el nivel 3 y tené al menos 5 Panaderías.",
        condicion: () => nivel >= 3 && negocios[1].cantidad >= 5,
        progresoTexto: () => `Nivel ${nivel}/3 • Panaderías: ${negocios[1].cantidad}/5`,
        recompensas: { dinero: 3000, xp: 150 },
        textoRecompensa: "💰 $3.000 + 📚 150 XP"
    },
    {
        id: "primer_inversor",
        titulo: "🏦 Primer inversor",
        descripcion: "Adquirí tu primer activo en la Bolsa de valores.",
        condicion: () => (typeof inversiones !== "undefined" ? inversiones : []).reduce((s, inv) => s + inv.cantidad, 0) >= 1,
        progresoTexto: () => `Activos en cartera: ${(typeof inversiones !== "undefined" ? inversiones : []).reduce((s, inv) => s + inv.cantidad, 0)} / 1`,
        recompensas: { xp: 250, accion: { indice: 0, cantidad: 1 } },
        textoRecompensa: "📚 250 XP + 🏦 1 Plazo fijo gratis"
    },
    {
        id: "primer_lujo",
        titulo: "🏎️ Coleccionista inicial",
        descripcion: "Comprá tu primer auto o propiedad en Patrimonio y alcanzá 10 pts de Prestigio.",
        condicion: () => prestigio >= 10,
        progresoTexto: () => `Prestigio: ${prestigio} / 10`,
        recompensas: { dinero: 10000, xp: 200, prestigio: 15 },
        textoRecompensa: "💰 $10.000 + 📚 200 XP + ✨ 15 Prestigio"
    },
    {
        id: "expansion_barrial",
        titulo: "🏪 Rey del barrio",
        descripcion: "Tené 15 Kioscos activos.",
        condicion: () => negocios[2].cantidad >= 15,
        progresoTexto: () => `Kioscos: ${negocios[2].cantidad} / 15`,
        recompensas: { dinero: 15000, empleado: { negocio: 2, tipo: 1, cantidad: 4 } },
        textoRecompensa: "💰 $15.000 + 🔧 4 Operarios en Kiosco"
    },
    {
        id: "cadena_super",
        titulo: "🛒 Cadena de supermercados",
        descripcion: "Alcanzá el nivel 8 y comprá 5 Supermercados.",
        condicion: () => nivel >= 8 && negocios[3].cantidad >= 5,
        progresoTexto: () => `Nivel ${nivel}/8 • Supermercados: ${negocios[3].cantidad}/5`,
        recompensas: { dinero: 60000, xp: 600, accion: { indice: 1, cantidad: 1 } },
        textoRecompensa: "💰 $60.000 + 📚 600 XP + 📈 1 Acción gratis"
    },
    {
        id: "magnate_industrial",
        titulo: "🏭 Magnate industrial",
        descripcion: "Comprá 5 Fábricas y alcanzá $1.000/s de ganancia neta.",
        condicion: () => negocios[4].cantidad >= 5 && ingresosPorSegundo >= 1000,
        progresoTexto: () => `Fábricas: ${negocios[4].cantidad}/5 • Ingresos: ${formatoDinero(ingresosPorSegundo)}/s`,
        recompensas: { dinero: 300000, empleado: { negocio: 4, tipo: 2, cantidad: 5 } },
        textoRecompensa: "💰 $300.000 + ⭐ 5 Especialistas en Fábrica"
    },
    {
        id: "plantilla_masiva",
        titulo: "👥 Gran empleador",
        descripcion: "Alcanzá 50 empleados contratados en todo tu imperio.",
        condicion: () => negocios.reduce((s, n) => s + contarEmpleados(n), 0) >= 50,
        progresoTexto: () => `Empleados totales: ${negocios.reduce((s, n) => s + contarEmpleados(n), 0)} / 50`,
        recompensas: { xp: 1500, empleado: { negocio: 4, tipo: 3, cantidad: 3 } },
        textoRecompensa: "📚 1.500 XP + 👔 3 Supervisores en Fábrica"
    },
    {
        id: "era_digital",
        titulo: "💻 Pionero tecnológico",
        descripcion: "Comprá tu primera Empresa tecnológica.",
        condicion: () => negocios[5].cantidad >= 1,
        progresoTexto: () => `Empresas tecnológicas: ${negocios[5].cantidad} / 1`,
        recompensas: { dinero: 1500000, accion: { indice: 2, cantidad: 2 } },
        textoRecompensa: "💰 $1.50 M + 🏢 2 Bienes raíces gratis"
    },
    {
        id: "aristocrata_lujo",
        titulo: "🏰 Alta sociedad",
        descripcion: "Acumulá 500 puntos de Prestigio con autos y mansiones.",
        condicion: () => prestigio >= 500,
        progresoTexto: () => `Prestigio: ${prestigio} / 500`,
        recompensas: { dinero: 2500000, prestigio: 100 },
        textoRecompensa: "💰 $2.50 M + ✨ 100 Prestigio"
    },
    {
        id: "cartera_diversificada",
        titulo: "📈 Lobo de Wall Street",
        descripcion: "Tené al menos 10 activos financieros en tu cartera.",
        condicion: () => (typeof inversiones !== "undefined" ? inversiones : []).reduce((s, inv) => s + inv.cantidad, 0) >= 10,
        progresoTexto: () => `Activos en cartera: ${(typeof inversiones !== "undefined" ? inversiones : []).reduce((s, inv) => s + inv.cantidad, 0)} / 10`,
        recompensas: { xp: 3000, accion: { indice: 3, cantidad: 1 } },
        textoRecompensa: "📚 3.000 XP + 🪙 1 Fondo de inversión gratis"
    },
    {
        id: "primer_renacimiento",
        titulo: "🔄 Nuevo comienzo",
        descripcion: "Completá tu primer Renacimiento.",
        condicion: () => renacimientos >= 1,
        progresoTexto: () => `Renacimientos: ${renacimientos} / 1`,
        recompensas: { dinero: 250000, xp: 2000, accion: { indice: 1, cantidad: 3 } },
        textoRecompensa: "💰 $250.000 + 📚 2.000 XP + 📈 3 Acciones gratis"
    },
    {
        id: "imperio_turistico",
        titulo: "🏨 Magnate hotelero",
        descripcion: "Comprá 3 Hoteles y alcanzá el nivel 25.",
        condicion: () => negocios[11].cantidad >= 3 && nivel >= 25,
        progresoTexto: () => `Nivel ${nivel}/25 • Hoteles: ${negocios[11].cantidad}/3`,
        recompensas: { dinero: 100000000, empleado: { negocio: 11, tipo: 3, cantidad: 10 } },
        textoRecompensa: "💰 $100.00 M + 👔 10 Supervisores en Hotel"
    },
    {
        id: "multinacional_global",
        titulo: "✈️ Corporación multinacional",
        descripcion: "Comprá tu primera Aerolínea.",
        condicion: () => negocios[20].cantidad >= 1,
        progresoTexto: () => `Aerolíneas: ${negocios[20].cantidad} / 1`,
        recompensas: { xp: 15000, accion: { indice: 4, cantidad: 2 } },
        textoRecompensa: "📚 15.000 XP + 🌎 2 Fondos internacionales gratis"
    },
    {
        id: "imperio_financiero",
        titulo: "🏦 Dueño del sistema financiero",
        descripcion: "Comprá un Banco y alcanzá el nivel 50.",
        condicion: () => negocios[21].cantidad >= 1 && nivel >= 50,
        progresoTexto: () => `Nivel ${nivel}/50 • Bancos: ${negocios[21].cantidad}/1`,
        recompensas: { dinero: 50000000000, xp: 50000, accion: { indice: 4, cantidad: 5 } },
        textoRecompensa: "💰 $50.00 B + 📚 50.000 XP + 🌎 5 Fondos internacionales"
    }
];


// ========================================
// 8. MEJORAS GENERALES (ÁRBOL DIVERSIFICADO)
// ========================================

const mejorasGenerales = [
    {
        nombre: "🛠️ Herramientas profesionales",
        categoria: "Trabajo Manual",
        efectoTexto: "+$4 por clic al trabajar",
        descripcion: "Mejorá tu equipo de trabajo manual. Ganás +$5 en total por cada clic en Trabajar.",
        precio: 250,
        nivelNecesario: 1,
        tipo: "clic_fijo",
        valor: 4,
        comprada: false
    },
    {
        nombre: "📢 Campaña de publicidad local",
        categoria: "Ingresos",
        efectoTexto: "+15% ingresos globales",
        descripcion: "Volantes y anuncios en redes sociales. Aumenta todos los ingresos de empresas un +15%.",
        precio: 1200,
        nivelNecesario: 2,
        tipo: "ingresos",
        valor: 1.15,
        comprada: false
    },
    {
        nombre: "💼 Consultoría freelance",
        categoria: "Trabajo Manual",
        efectoTexto: "+$45 por clic al trabajar",
        descripcion: "Ofrecé asesorías rápidas entre turnos. Ganás +$50 por cada clic en Trabajar.",
        precio: 4500,
        nivelNecesario: 3,
        tipo: "clic_fijo",
        valor: 45,
        comprada: false
    },
    {
        nombre: "📚 Escuela de negocios",
        categoria: "Experiencia",
        efectoTexto: "+30% XP ganada",
        descripcion: "Capacitación ejecutiva acelerada. Aumenta en un +30% toda la experiencia (XP) que ganás.",
        precio: 12000,
        nivelNecesario: 4,
        tipo: "xp",
        valor: 1.30,
        comprada: false
    },
    {
        nombre: "🏢 Oficinas modulares",
        categoria: "Personal",
        efectoTexto: "+10 capacidad por puesto",
        descripcion: "Amplía los espacios de trabajo. Suma +10 lugares extra al límite de cada puesto en todos los negocios.",
        precio: 30000,
        nivelNecesario: 6,
        tipo: "capacidad",
        valor: 10,
        comprada: false
    },
    {
        nombre: "📉 Optimización de nómina",
        categoria: "Finanzas",
        efectoTexto: "-15% sueldos operativos",
        descripcion: "Contratos más eficientes y turnos optimizados. Reduce en un 15% el gasto de sueldos por segundo.",
        precio: 85000,
        nivelNecesario: 8,
        tipo: "sueldos",
        valor: 0.85,
        comprada: false
    },
    {
        nombre: "🏗️ Contratos mayoristas",
        categoria: "Expansión",
        efectoTexto: "-10% costo de empresas",
        descripcion: "Acuerdos directos con proveedores. Reduce en un 10% el precio de comprar nuevas empresas.",
        precio: 250000,
        nivelNecesario: 10,
        tipo: "descuento_negocios",
        valor: 0.90,
        comprada: false
    },
    {
        nombre: "⚡ Firma de contratos VIP",
        categoria: "Trabajo Manual",
        efectoTexto: "+$450 y +5% del ingreso/s por clic",
        descripcion: "Cada clic en Trabajar suma +$450 fijos más el 5% de tus ingresos netos por segundo actuales.",
        precio: 600000,
        nivelNecesario: 12,
        tipo: "clic_mixto",
        valor: 450,
        porcentaje: 0.05,
        comprada: false
    },
    {
        nombre: "🏦 Asesor financiero de Wall Street",
        categoria: "Bolsa",
        efectoTexto: "+35% ganancias de Bolsa",
        descripcion: "Estrategias avanzadas en el mercado. Aumenta un +35% los dividendos periódicos de tus inversiones.",
        precio: 2000000,
        nivelNecesario: 15,
        tipo: "bolsa",
        valor: 1.35,
        comprada: false
    },
    {
        nombre: "🌎 Expansión empresarial nacional",
        categoria: "Ingresos",
        efectoTexto: "x2 ingresos globales",
        descripcion: "Abre sucursales en las principales ciudades del país. Duplica todos los ingresos de tus empresas.",
        precio: 8000000,
        nivelNecesario: 18,
        tipo: "ingresos",
        valor: 2.00,
        comprada: false
    },
    {
        nombre: "🏙️ Torres corporativas",
        categoria: "Personal",
        efectoTexto: "+25 capacidad por puesto",
        descripcion: "Rascacielos de oficinas. Suma +25 lugares extra al límite máximo de cada puesto en todos los negocios.",
        precio: 35000000,
        nivelNecesario: 22,
        tipo: "capacidad",
        valor: 25,
        comprada: false
    },
    {
        nombre: "🧾 Ingeniería fiscal internacional",
        categoria: "Finanzas",
        efectoTexto: "-25% sueldos operativos",
        descripcion: "Reestructuración financiera global. Reduce otro 25% los gastos operativos de personal.",
        precio: 150000000,
        nivelNecesario: 26,
        tipo: "sueldos",
        valor: 0.75,
        comprada: false
    },
    {
        nombre: "🤖 Inteligencia artificial corporativa",
        categoria: "Ingresos",
        efectoTexto: "x2.5 ingresos globales",
        descripcion: "Automatización inteligente en todas tus divisiones. Multiplica por 2.5 los ingresos de tus empresas.",
        precio: 800000000,
        nivelNecesario: 32,
        tipo: "ingresos",
        valor: 2.50,
        comprada: false
    },
    {
        nombre: "👑 Monopolio económico mundial",
        categoria: "Ingresos",
        efectoTexto: "x4 ingresos globales",
        descripcion: "Dominio absoluto del mercado internacional. Multiplica por 4 todos los ingresos de tu imperio.",
        precio: 15000000000,
        nivelNecesario: 40,
        tipo: "ingresos",
        valor: 4.00,
        comprada: false
    }
];


// ========================================
// 9. NAVEGACIÓN DEL MENÚ
// ========================================

function mostrarSeccion(nombre) {
    if (nombre === "finanzas") actualizarFinanzas();
    if (nombre === "patrimonio") actualizarPatrimonio();

    const secciones = document.querySelectorAll(".panel-seccion");
    const botones = document.querySelectorAll(".menu-boton");

    const destino = document.getElementById("seccion-" + nombre);

    if (!destino) {
        console.error("No se encontró la sección:", nombre);
        return;
    }

    secciones.forEach(seccion => {
        seccion.hidden = true;
    });

    destino.hidden = false;

    botones.forEach(boton => {

        boton.classList.toggle(
            "activo",
            boton.dataset.seccion === nombre
        );

    });

}

document.querySelectorAll(".menu-boton[data-seccion]").forEach(boton => {

    boton.addEventListener("click", () => {
        mostrarSeccion(boton.dataset.seccion);
    });

});


// ========================================
// 10. FORMATO DE DINERO Y NOTIFICACIONES
// ========================================

function formatoDinero(valor) {

    if (!Number.isFinite(valor)) return "$0";

    if (valor >= 1000000000000) {
        return "$" + (valor / 1000000000000).toFixed(2) + " T";
    }

    if (valor >= 1000000000) {
        return "$" + (valor / 1000000000).toFixed(2) + " B";
    }

    if (valor >= 1000000) {
        return "$" + (valor / 1000000).toFixed(2) + " M";
    }

    if (valor >= 1000) {
        return "$" + (valor / 1000).toFixed(2) + " K";
    }

    return "$" + Math.floor(valor).toLocaleString("es-AR");

}

function mostrarToast(mensaje, tipo = "info") {
    const contenedor = document.getElementById("notificaciones-toast");
    if (!contenedor) {
        alert(mensaje);
        return;
    }

    const toast = document.createElement("div");
    toast.className = `toast-item toast-${tipo}`;
    toast.textContent = mensaje;
    contenedor.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}


// ========================================
// 11. EXPERIENCIA Y NIVELES
// ========================================

function ganarExperiencia(cantidad) {

    if (!Number.isFinite(cantidad) || cantidad <= 0) return;

    experiencia += cantidad * multiplicadorXP;

    while (experiencia >= experienciaNecesaria) {

        experiencia -= experienciaNecesaria;

        nivel++;

        experienciaNecesaria = Math.floor(
            experienciaNecesaria * 1.35
        );

        alert("¡Subiste al nivel " + nivel + "!");

    }

    actualizarNivel();
    actualizarProgresion();

}

function experienciaPorCompra(precio, factor = 1) {

    if (!Number.isFinite(precio) || precio <= 0) return 0;

    return Math.max(
        1,
        Math.floor(Math.log10(precio + 1) * 5 * factor)
    );

}

function actualizarNivel() {

    const nivelElemento = document.getElementById("nivel");
    const experienciaElemento = document.getElementById("experiencia");
    const barra = document.getElementById("barra-experiencia");

    if (nivelElemento) {
        nivelElemento.textContent = nivel;
    }

    if (experienciaElemento) {
        experienciaElemento.textContent =
            Math.floor(experiencia) + " / " + experienciaNecesaria;
    }

    if (barra) {

        barra.style.width =
            Math.min(100, (experiencia / experienciaNecesaria) * 100) + "%";

    }

}


// ========================================
// 12. MULTIPLICADOR GENERAL Y EFECTOS DE MEJORAS
// ========================================

function calcularGananciaPorClic() {
    return ingresoPorClic + (ingresosPorSegundo * porcentajeIngresoPorClic);
}

function actualizarBotonTrabajar() {
    const btn = document.getElementById("trabajar");
    if (!btn) return;
    const ganancia = calcularGananciaPorClic();
    btn.textContent = "💵 TRABAJAR +" + formatoDinero(ganancia);
}

function calcularMultiplicadorGeneral() {

    multiplicadorGeneral = 1;
    ingresoPorClic = 1;
    porcentajeIngresoPorClic = 0;
    multiplicadorSueldos = 1;
    multiplicadorCostoNegocios = 1;
    multiplicadorXP = 1;
    multiplicadorBolsa = 1;
    capacidadExtraEmpleados = 0;

    mejorasGenerales.forEach(mejora => {

        if (!mejora.comprada) return;

        switch (mejora.tipo) {
            case "ingresos":
                multiplicadorGeneral *= mejora.valor;
                break;
            case "clic_fijo":
                ingresoPorClic += mejora.valor;
                break;
            case "clic_mixto":
                ingresoPorClic += mejora.valor;
                porcentajeIngresoPorClic += (mejora.porcentaje || 0);
                break;
            case "sueldos":
                multiplicadorSueldos *= mejora.valor;
                break;
            case "descuento_negocios":
                multiplicadorCostoNegocios *= mejora.valor;
                break;
            case "xp":
                multiplicadorXP *= mejora.valor;
                break;
            case "bolsa":
                multiplicadorBolsa *= mejora.valor;
                break;
            case "capacidad":
                capacidadExtraEmpleados += mejora.valor;
                break;
            default:
                if (mejora.multiplicador) {
                    multiplicadorGeneral *= mejora.multiplicador;
                }
                break;
        }

    });

    recalcularMultiplicadorRenacimiento();
    multiplicadorGeneral *= multiplicadorRenacimiento;
    actualizarBotonTrabajar();

}


// ========================================
// 13. LÍMITE DE EMPLEADOS (INDEPENDIENTE POR TIPO)
// ========================================

function obtenerLimiteEmpleados(negocio) {

    if (!negocio) return 0;

    const precio = negocio.precioInicial;
    let limiteBase = 25;

    if (precio < 1000) limiteBase = 25;
    else if (precio < 10000) limiteBase = 50;
    else if (precio < 100000) limiteBase = 100;
    else if (precio < 1000000) limiteBase = 175;
    else if (precio < 10000000) limiteBase = 250;
    else if (precio < 100000000) limiteBase = 400;
    else if (precio < 1000000000) limiteBase = 600;
    else if (precio < 10000000000) limiteBase = 850;
    else limiteBase = 1200;

    const extraPorUnidades = negocio.cantidad * 5;

    return limiteBase + extraPorUnidades + capacidadExtraEmpleados;

}

function contarEmpleados(negocio) {

    if (!negocio || !Array.isArray(negocio.empleados)) return 0;

    return negocio.empleados.reduce(
        (total, cantidad) => total + cantidad,
        0
    );

}


// ========================================
// 14. CALCULAR INGRESOS, IMPUESTOS Y CUOTAS
// ========================================

function calcularTasaImpuestoEfectiva() {
    let tasaBase = 0;

    if (ingresosBrutosPorSegundo >= 10000000) tasaBase = 0.22;
    else if (ingresosBrutosPorSegundo >= 500000) tasaBase = 0.18;
    else if (ingresosBrutosPorSegundo >= 25000) tasaBase = 0.14;
    else if (ingresosBrutosPorSegundo >= 1000) tasaBase = 0.10;
    else if (ingresosBrutosPorSegundo >= 50) tasaBase = 0.05;
    else tasaBase = 0;

    const reduccionEscudos = escudosFiscales.reduce(
        (acc, e) => (e.comprado ? acc + e.reduccion : acc),
        0
    );

    const tasaFinal = Math.max(0, tasaBase * (1 - Math.min(0.85, reduccionEscudos)));
    return { tasaBase, reduccionEscudos, tasaFinal };
}

function calcularIngresos() {

    ingresosPorSegundo = 0;
    ingresosBrutosPorSegundo = 0;
    gastosOperativosPorSegundo = 0;
    impuestosPorSegundo = 0;
    cuotaPrestamosPorSegundo = 0;
    deudaTotalPendiente = 0;

    negocios.forEach(negocio => {

        if (negocio.cantidad <= 0) return;

        let ingreso = negocio.ingreso;

        ingreso *= negocio.cantidad;
        ingreso *= negocio.multiplicador;
        ingreso *= multiplicadorGeneral;

        let bonificacionEmpleados = 0;

        negocio.empleados.forEach((cantidad, indice) => {

            const empleado = tiposEmpleados[indice];

            if (!empleado) return;

            bonificacionEmpleados +=
                cantidad * empleado.bonificacion;

            gastosOperativosPorSegundo +=
                cantidad * empleado.sueldo * multiplicadorSueldos;

        });

        ingreso *= (1 + bonificacionEmpleados);

        let bonificacionGerentes = 0;

        if (Array.isArray(negocio.gerentes)) {
            negocio.gerentes.forEach((activo, indice) => {
                if (activo && tiposGerentes[indice]) {
                    bonificacionGerentes += tiposGerentes[indice].bonificacion;
                    gastosOperativosPorSegundo += tiposGerentes[indice].sueldo * multiplicadorSueldos;
                }
            });
        } else if (negocio.gerente >= 0) {
            const gerente = tiposGerentes[negocio.gerente];
            if (gerente) {
                bonificacionGerentes += gerente.bonificacion;
                gastosOperativosPorSegundo += gerente.sueldo * multiplicadorSueldos;
            }
        }

        ingreso *= (1 + bonificacionGerentes);

        ingresosBrutosPorSegundo += ingreso;

    });

    const baseImponible = Math.max(0, ingresosBrutosPorSegundo - gastosOperativosPorSegundo);
    const { tasaFinal } = calcularTasaImpuestoEfectiva();
    impuestosPorSegundo = baseImponible * tasaFinal;

    prestamosActivos.forEach(p => {
        if (p.saldoRestante > 0) {
            cuotaPrestamosPorSegundo += Math.min(p.cuotaPorSegundo, p.saldoRestante);
            deudaTotalPendiente += p.saldoRestante;
        }
    });

    ingresosPorSegundo =
        ingresosBrutosPorSegundo -
        gastosOperativosPorSegundo -
        impuestosPorSegundo -
        cuotaPrestamosPorSegundo;

    if (!Number.isFinite(ingresosPorSegundo) || ingresosPorSegundo < 0) {
        ingresosPorSegundo = 0;
    }

    actualizarInterfazDinero();
    actualizarBotonTrabajar();

}


// ========================================
// 15. ACTUALIZAR DINERO Y PRESTIGIO EN PANTALLA
// ========================================

function actualizarInterfazDinero() {

    const dineroElemento = document.getElementById("dinero");
    const ingresosElemento = document.getElementById("ingresos") || document.getElementById("ingresos-segundo");
    const prestigioElemento = document.getElementById("prestigio");

    if (dineroElemento) {
        dineroElemento.textContent = formatoDinero(dinero);
    }

    if (ingresosElemento) {
        ingresosElemento.textContent = formatoDinero(ingresosPorSegundo) + "/s";
    }

    if (prestigioElemento) {
        prestigioElemento.textContent = prestigio.toLocaleString("es-AR");
    }

}


// ========================================
// 16. ESTADÍSTICAS
// ========================================

function actualizarEstadisticas() {

    actualizarInterfazDinero();

    const capitalPanel = document.getElementById("capital-panel");
    const acumulado = document.getElementById("dinero-acumulado");
    const ingresosBrutos = document.getElementById("ingresos-brutos");
    const gastos = document.getElementById("gastos-operativos");
    const gananciaNeta = document.getElementById("ganancia-neta");
    const negociosActivos = document.getElementById("negocios-activos") || document.getElementById("cantidad-negocios");
    const personalTotal = document.getElementById("personal-total");

    if (capitalPanel) {
        capitalPanel.textContent = formatoDinero(dinero);
    }

    if (acumulado) {
        acumulado.textContent = formatoDinero(dineroAcumulado);
    }

    if (ingresosBrutos) {
        ingresosBrutos.textContent = formatoDinero(ingresosBrutosPorSegundo) + "/s";
    }

    if (gastos) {
        gastos.textContent = formatoDinero(gastosOperativosPorSegundo) + "/s";
    }

    if (gananciaNeta) {
        gananciaNeta.textContent = formatoDinero(ingresosPorSegundo) + "/s";
    }

    if (negociosActivos) {
        const total = negocios.reduce(
            (suma, negocio) => suma + negocio.cantidad,
            0
        );
        negociosActivos.textContent = total;
    }

    if (personalTotal) {
        const totalEmpleados = negocios.reduce(
            (suma, negocio) => suma + contarEmpleados(negocio) + (Array.isArray(negocio.gerentes) ? negocio.gerentes.filter(Boolean).length : 0),
            0
        );
        personalTotal.textContent = totalEmpleados;
    }

}


// ========================================
// 17. PANEL FINANCIERO (PRÉSTAMOS, IMPUESTOS Y PROYECCIÓN)
// ========================================

function solicitarPrestamo(indiceOpcion) {
    const opcion = opcionesPrestamos[indiceOpcion];
    if (!opcion) return;

    if (nivel < opcion.nivelNecesario) {
        alert("Necesitás alcanzar el nivel " + opcion.nivelNecesario + " para solicitar este crédito.");
        return;
    }

    const yaActivo = prestamosActivos.some(p => p.id === opcion.id && p.saldoRestante > 0);
    if (yaActivo) {
        alert("Ya tenés activo este tipo de préstamo. Cancelalo antes de solicitar otro igual.");
        return;
    }

    const descuentoPrestigio = obtenerDescuentoInteresPorPrestigio();
    const interesEfectivo = opcion.interes * (1 - descuentoPrestigio);
    const totalADevolver = Math.round(opcion.monto * (1 + interesEfectivo));
    const cuotaPorSegundo = totalADevolver / opcion.duracionSegundos;

    dinero += opcion.monto;
    dineroAcumulado += opcion.monto;

    prestamosActivos.push({
        id: opcion.id,
        nombre: opcion.nombre,
        montoOriginal: opcion.monto,
        totalADevolver,
        saldoRestante: totalADevolver,
        cuotaPorSegundo
    });

    calcularIngresos();
    actualizarEstadisticas();
    actualizarFinanzas();
    guardarPartida();

    alert(
        "🏦 ¡Crédito aprobado!\n\n" +
        "Recibiste: " + formatoDinero(opcion.monto) + "\n" +
        "Tasa aplicada: " + (interesEfectivo * 100).toFixed(1) + "%" +
        (descuentoPrestigio > 0 ? " (Incluye -" + Math.round(descuentoPrestigio * 100) + "% por Prestigio)" : "") + "\n" +
        "Total a devolver: " + formatoDinero(totalADevolver) + " (" + formatoDineroDetallado(cuotaPorSegundo) + "/s)"
    );
}

function cancelarPrestamoAnticipado(indiceActivo) {
    const prestamo = prestamosActivos[indiceActivo];
    if (!prestamo || prestamo.saldoRestante <= 0) return;

    if (dinero < prestamo.saldoRestante) {
        alert("No tenés suficiente dinero para cancelar el saldo restante (" + formatoDinero(prestamo.saldoRestante) + ").");
        return;
    }

    dinero -= prestamo.saldoRestante;
    prestamo.saldoRestante = 0;

    prestamosActivos = prestamosActivos.filter(p => p.saldoRestante > 0.01);

    calcularIngresos();
    actualizarEstadisticas();
    actualizarFinanzas();
    guardarPartida();
}

function comprarEscudoFiscal(indice) {
    const escudo = escudosFiscales[indice];
    if (!escudo || escudo.comprado) return;

    if (nivel < escudo.nivelNecesario) {
        alert("Necesitás alcanzar el nivel " + escudo.nivelNecesario + " para adquirir este escudo fiscal.");
        return;
    }

    if (dinero < escudo.precio) {
        alert("No tenés suficiente dinero.");
        return;
    }

    dinero -= escudo.precio;
    escudo.comprado = true;

    ganarExperiencia(experienciaPorCompra(escudo.precio, 0.5));

    calcularIngresos();
    actualizarEstadisticas();
    actualizarFinanzas();
    guardarPartida();
}

function procesarCuotasPrestamos() {
    if (prestamosActivos.length === 0) return;

    let huboCambios = false;

    prestamosActivos.forEach(p => {
        if (p.saldoRestante > 0) {
            const pago = Math.min(p.cuotaPorSegundo, p.saldoRestante);
            p.saldoRestante -= pago;
            huboCambios = true;
        }
    });

    const antes = prestamosActivos.length;
    prestamosActivos = prestamosActivos.filter(p => p.saldoRestante > 0.01);

    if (huboCambios || prestamosActivos.length !== antes) {
        calcularIngresos();
    }
}

function actualizarFinanzas() {

    actualizarEstadisticas();

    const seccion = document.getElementById("seccion-finanzas");
    if (!seccion) return;

    let contenedor = document.getElementById("panel-finanzas-avanzado");
    if (!contenedor) {
        contenedor = document.createElement("div");
        contenedor.id = "panel-finanzas-avanzado";
        const titulo = seccion.querySelector(".titulo");
        seccion.innerHTML = "";
        if (titulo) seccion.appendChild(titulo);
        seccion.appendChild(contenedor);
    }

    if (seccion.hidden) return;

    const { tasaBase, reduccionEscudos, tasaFinal } = calcularTasaImpuestoEfectiva();
    const descuentoPrestigio = obtenerDescuentoInteresPorPrestigio();
    const ganancia1Min = ingresosPorSegundo * 60;
    const ganancia10Min = ingresosPorSegundo * 600;
    const ganancia1Hora = ingresosPorSegundo * 3600;

    const margenNeto = ingresosBrutosPorSegundo > 0
        ? Math.max(0, Math.round((ingresosPorSegundo / ingresosBrutosPorSegundo) * 100))
        : 0;

    const pctSueldos = ingresosBrutosPorSegundo > 0 ? Math.min(100, (gastosOperativosPorSegundo / ingresosBrutosPorSegundo) * 100) : 0;
    const pctImpuestos = ingresosBrutosPorSegundo > 0 ? Math.min(100, (impuestosPorSegundo / ingresosBrutosPorSegundo) * 100) : 0;
    const pctCuotas = ingresosBrutosPorSegundo > 0 ? Math.min(100, (cuotaPrestamosPorSegundo / ingresosBrutosPorSegundo) * 100) : 0;
    const pctNeto = Math.max(0, 100 - pctSueldos - pctImpuestos - pctCuotas);

    contenedor.style.cssText = "display:flex; flex-direction:column; gap:24px; width:100%;";

    contenedor.innerHTML = `

        <!-- 1. FLUJO DE CAJA Y PROYECCIÓN -->
        <div style="background:linear-gradient(135deg, #1f2937 0%, #111827 100%); border:1px solid #d6a84f; border-radius:14px; padding:22px; box-shadow:0 8px 25px rgba(0,0,0,0.3);">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px;">
                <div>
                    <span style="font-size:11px; letter-spacing:1px; color:#f5c76b; font-weight:bold;">TESORERÍA Y FLUJO DE CAJA</span>
                    <h2 style="color:#ffffff; font-size:21px; margin-top:4px;">⏱️ Proyección de Ingresos Netos</h2>
                </div>
                <div style="background:#111827; border:1px solid #374151; padding:8px 14px; border-radius:9px; font-size:12px; color:#d1d5db;">
                    Margen operativo limpio: <strong style="color:#4ade80;">${margenNeto}%</strong>
                </div>
            </div>

            <!-- Desglose por segundo -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:12px; margin-bottom:18px;">
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:12px 14px;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">INGRESOS BRUTOS</span>
                    <strong style="font-size:17px; color:#ffffff;">+${formatoDinero(ingresosBrutosPorSegundo)}/s</strong>
                </div>
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:12px 14px;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">SUELDOS PERSONAL</span>
                    <strong style="font-size:17px; color:#f87171;">-${formatoDinero(gastosOperativosPorSegundo)}/s</strong>
                </div>
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:12px 14px;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">IMPUESTOS (${(tasaFinal * 100).toFixed(1)}%)</span>
                    <strong style="font-size:17px; color:#fbbf24;">-${formatoDinero(impuestosPorSegundo)}/s</strong>
                </div>
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:12px 14px;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">CUOTAS PRÉSTAMOS</span>
                    <strong style="font-size:17px; color:#60a5fa;">-${formatoDinero(cuotaPrestamosPorSegundo)}/s</strong>
                </div>
                <div style="background:#123b2b; border:1px solid #166534; border-radius:10px; padding:12px 14px;">
                    <span style="display:block; font-size:11px; color:#a7f3d0;">GANANCIA NETA REAL</span>
                    <strong style="font-size:18px; color:#4ade80;">+${formatoDinero(ingresosPorSegundo)}/s</strong>
                </div>
            </div>

            <!-- Barra de distribución de ingresos -->
            <div style="margin-bottom:18px;">
                <div style="display:flex; justify-content:space-between; font-size:11px; color:#9ca3af; margin-bottom:5px;">
                    <span>Distribución de ingresos brutos</span>
                    <span>🟢 Neto ${pctNeto.toFixed(0)}% • 🔴 Sueldos ${pctSueldos.toFixed(0)}% • 🟡 Impuestos ${pctImpuestos.toFixed(0)}% • 🔵 Deuda ${pctCuotas.toFixed(0)}%</span>
                </div>
                <div style="width:100%; height:10px; background:#0b0f19; border-radius:99px; overflow:hidden; display:flex;">
                    <div style="width:${pctNeto}%; background:#4ade80;"></div>
                    <div style="width:${pctSueldos}%; background:#f87171;"></div>
                    <div style="width:${pctImpuestos}%; background:#fbbf24;"></div>
                    <div style="width:${pctCuotas}%; background:#60a5fa;"></div>
                </div>
            </div>

            <!-- Proyección temporal -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:14px; text-align:center;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">EN 1 MINUTO</span>
                    <strong style="font-size:19px; color:#f5c76b;">+${formatoDinero(ganancia1Min)}</strong>
                </div>
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:14px; text-align:center;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">EN 10 MINUTOS</span>
                    <strong style="font-size:19px; color:#f5c76b;">+${formatoDinero(ganancia10Min)}</strong>
                </div>
                <div style="background:#111827; border:1px solid #374151; border-radius:10px; padding:14px; text-align:center;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">EN 1 HORA</span>
                    <strong style="font-size:19px; color:#4ade80;">+${formatoDinero(ganancia1Hora)}</strong>
                </div>
            </div>
        </div>

        <!-- 2. PRÉSTAMOS BANCARIOS -->
        <div style="background:#1f2937; border:1px solid #374151; border-radius:14px; padding:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
                <div>
                    <h2 style="color:#f5c76b; font-size:20px; margin:0 0 4px 0;">🏦 Préstamos Bancarios</h2>
                    <p style="color:#9ca3af; font-size:13px; margin:0;">
                        Obtené capital inmediato. 
                        ${descuentoPrestigio > 0
                            ? `<span style="color:#4ade80;">✨ Bonificación por Prestigio: -${Math.round(descuentoPrestigio * 100)}% en intereses.</span>`
                            : `✨ Acumulá 100+ de Prestigio en Patrimonio para reducir las tasas de interés.`
                        }
                    </p>
                </div>
                <div style="background:#111827; border:1px solid ${deudaTotalPendiente > 0 ? "#60a5fa" : "#374151"}; padding:8px 14px; border-radius:9px; font-size:12px; color:#d1d5db;">
                    Deuda total pendiente: <strong style="color:${deudaTotalPendiente > 0 ? "#60a5fa" : "#4ade80"};">${formatoDinero(deudaTotalPendiente)}</strong>
                </div>
            </div>

            ${
                prestamosActivos.length > 0
                ? `
                    <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:18px;">
                        ${prestamosActivos.map((p, idx) => {
                            const pagadoPct = Math.min(100, Math.max(0, Math.round(((p.totalADevolver - p.saldoRestante) / p.totalADevolver) * 100)));
                            const puedeCancelar = dinero >= p.saldoRestante;
                            return `
                                <div style="background:#111827; border:1px solid #60a5fa; border-radius:10px; padding:14px 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                                    <div style="flex:1 1 250px;">
                                        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                                            <strong style="color:#60a5fa; font-size:15px;">${p.nombre}</strong>
                                            <span style="font-size:12px; color:#9ca3af;">Cuota: ${formatoDineroDetallado(p.cuotaPorSegundo)}/s</span>
                                        </div>
                                        <div style="display:flex; align-items:center; gap:10px;">
                                            <div style="flex:1; max-width:240px; height:7px; background:#1f2937; border-radius:99px; overflow:hidden;">
                                                <div style="width:${pagadoPct}%; height:100%; background:#60a5fa;"></div>
                                            </div>
                                            <span style="font-size:12px; color:#d1d5db;">Restante: <strong>${formatoDinero(p.saldoRestante)}</strong> (${pagadoPct}% pagado)</span>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        class="btn-cancelar-prestamo"
                                        data-idx="${idx}"
                                        ${!puedeCancelar ? "disabled" : ""}
                                        style="width:auto; margin:0; padding:9px 14px; border:none; border-radius:7px; font-weight:bold; font-size:12px; cursor:${puedeCancelar ? "pointer" : "not-allowed"}; background:${puedeCancelar ? "#60a5fa" : "#374151"}; color:${puedeCancelar ? "#111827" : "#9ca3af"};"
                                    >
                                        LIQUIDAR DEUDA (${formatoDinero(p.saldoRestante)})
                                    </button>
                                </div>
                            `;
                        }).join("")}
                    </div>
                `
                : ""
            }

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:14px;">
                ${opcionesPrestamos.map((op, i) => {
                    const desbloqueado = nivel >= op.nivelNecesario;
                    const activo = prestamosActivos.some(p => p.id === op.id && p.saldoRestante > 0);
                    const interesReal = op.interes * (1 - descuentoPrestigio);
                    const totalDevolver = Math.round(op.monto * (1 + interesReal));
                    const cuota = totalDevolver / op.duracionSegundos;

                    return `
                        <div style="background:#111827; border:1px solid ${activo ? "#60a5fa" : "#374151"}; border-radius:11px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                                    <strong style="color:#f5c76b; font-size:15px;">${op.nombre}</strong>
                                    <span style="font-size:11px; color:${desbloqueado ? "#4ade80" : "#f87171"};">Niv. ${op.nivelNecesario}</span>
                                </div>
                                <p style="color:#ffffff; font-size:18px; font-weight:bold; margin:4px 0;">+${formatoDinero(op.monto)}</p>
                                <p style="color:#9ca3af; font-size:12px; margin:2px 0;">Total a devolver: <strong>${formatoDinero(totalDevolver)}</strong> (+${(interesReal * 100).toFixed(1)}%)</p>
                                <p style="color:#60a5fa; font-size:12px; margin:2px 0;">Cuota: <strong>${formatoDineroDetallado(cuota)}/s</strong> (${op.duracionSegundos}s)</p>
                            </div>
                            <button
                                type="button"
                                class="btn-pedir-prestamo"
                                data-idx="${i}"
                                ${!desbloqueado || activo ? "disabled" : ""}
                                style="width:100%; margin:0; padding:10px; border:none; border-radius:7px; font-weight:bold; font-size:12px; cursor:${desbloqueado && !activo ? "pointer" : "not-allowed"}; background:${activo ? "#1e3a5f" : desbloqueado ? "#d6a84f" : "#374151"}; color:${activo ? "#60a5fa" : desbloqueado ? "#111827" : "#9ca3af"};"
                            >
                                ${activo ? "CRÉDITO EN CURSO" : !desbloqueado ? `🔒 NIVEL ${op.nivelNecesario}` : "SOLICITAR PRÉSTAMO"}
                            </button>
                        </div>
                    `;
                }).join("")}
            </div>
        </div>

        <!-- 3. IMPUESTOS Y ESCUDOS FISCALES -->
        <div style="background:#1f2937; border:1px solid #374151; border-radius:14px; padding:22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
                <div>
                    <h2 style="color:#f5c76b; font-size:20px; margin:0 0 4px 0;">🧾 Impuestos y Escudos Fiscales</h2>
                    <p style="color:#9ca3af; font-size:13px; margin:0;">
                        Alícuota base actual: <strong>${(tasaBase * 100).toFixed(0)}%</strong> •
                        Reducción por escudos: <strong style="color:#4ade80;">-${Math.round(reduccionEscudos * 100)}%</strong> •
                        Impuesto efectivo: <strong style="color:#fbbf24;">${(tasaFinal * 100).toFixed(1)}%</strong>
                    </p>
                </div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
                ${escudosFiscales.map((esc, i) => {
                    const desbloqueado = nivel >= esc.nivelNecesario;
                    const puedeComprar = !esc.comprado && desbloqueado && dinero >= esc.precio;

                    return `
                        <div style="background:#111827; border:1px solid ${esc.comprado ? "#4ade80" : "#374151"}; border-radius:11px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                                    <strong style="color:#f5c76b; font-size:15px;">${esc.nombre}</strong>
                                    <span style="font-size:11px; color:${desbloqueado ? "#4ade80" : "#f87171"};">Niv. ${esc.nivelNecesario}</span>
                                </div>
                                <p style="color:#d1d5db; font-size:12px; line-height:1.4; margin:0 0 8px 0;">${esc.descripcion}</p>
                                <span style="display:inline-block; background:#123b2b; color:#4ade80; font-size:11px; font-weight:bold; padding:3px 8px; border-radius:6px;">
                                    -${Math.round(esc.reduccion * 100)}% carga impositiva
                                </span>
                            </div>
                            <button
                                type="button"
                                class="btn-comprar-escudo"
                                data-idx="${i}"
                                ${esc.comprado || !puedeComprar ? "disabled" : ""}
                                style="width:100%; margin:0; padding:10px; border:none; border-radius:7px; font-weight:bold; font-size:12px; cursor:${puedeComprar ? "pointer" : "not-allowed"}; background:${esc.comprado ? "#123b2b" : puedeComprar ? "#d6a84f" : "#374151"}; color:${esc.comprado ? "#4ade80" : puedeComprar ? "#111827" : "#9ca3af"};"
                            >
                                ${esc.comprado ? "✅ ESCUDO ACTIVO" : !desbloqueado ? `🔒 NIVEL ${esc.nivelNecesario}` : `CONTRATAR • ${formatoDinero(esc.precio)}`}
                            </button>
                        </div>
                    `;
                }).join("")}
            </div>
        </div>

    `;

    contenedor.querySelectorAll(".btn-pedir-prestamo").forEach(btn => {
        btn.addEventListener("click", () => solicitarPrestamo(Number(btn.dataset.idx)));
    });

    contenedor.querySelectorAll(".btn-cancelar-prestamo").forEach(btn => {
        btn.addEventListener("click", () => cancelarPrestamoAnticipado(Number(btn.dataset.idx)));
    });

    contenedor.querySelectorAll(".btn-comprar-escudo").forEach(btn => {
        btn.addEventListener("click", () => comprarEscudoFiscal(Number(btn.dataset.idx)));
    });

}


// ========================================
// 18. ACTUALIZAR PROGRESIÓN Y RECLAMAR LOGROS
// ========================================

let filtroLogrosActual = "todos";

function obtenerProgresoNumericoLogro(logro) {
    const texto = logro.progresoTexto();
    const coincidencia = texto.match(/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/);
    if (!coincidencia) return logro.condicion() ? 100 : 0;

    const actual = parseFloat(coincidencia[1].replace(",", "."));
    const total = parseFloat(coincidencia[2].replace(",", "."));
    if (!total || total <= 0) return 0;

    return Math.min(100, Math.max(0, Math.round((actual / total) * 100)));
}

function reclamarLogro(id) {

    const logro = logrosEmpresariales.find(l => l.id === id);
    if (!logro || logrosReclamados.includes(id)) return;
    if (!logro.condicion()) return;

    logrosReclamados.push(id);

    const rec = logro.recompensas;

    if (rec.dinero) {
        dinero += rec.dinero;
        dineroAcumulado += rec.dinero;
    }

    if (rec.xp) {
        ganarExperiencia(rec.xp);
    }

    if (rec.prestigio) {
        prestigio += rec.prestigio;
        calcularMultiplicadorGeneral();
        calcularIngresos();
    }

    if (rec.empleado) {
        const neg = negocios[rec.empleado.negocio];
        if (neg) {
            if (neg.cantidad === 0) neg.cantidad = 1;
            neg.empleados[rec.empleado.tipo] += rec.empleado.cantidad;
        }
    }

    if (rec.accion && typeof inversiones !== "undefined") {
        const inv = inversiones[rec.accion.indice];
        if (inv) {
            const capitalAnterior = inv.cantidad * inv.costoPromedio;
            inv.cantidad += rec.accion.cantidad;
            inv.costoPromedio = (capitalAnterior + (inv.precio * rec.accion.cantidad)) / inv.cantidad;
        }
    }

    calcularIngresos();
    actualizarInterfazDinero();
    actualizarNegocios();
    actualizarPersonal();
    actualizarEstadisticas();
    actualizarTodoMercado();
    actualizarProgresion();
    actualizarPatrimonio();
    guardarPartida();
    guardarInversiones();

    alert(
        "🏆 ¡Logro reclamado: " + logro.titulo + "!\n\n" +
        "Recibiste: " + logro.textoRecompensa
    );

}

function actualizarProgresion() {

    const contenedor = document.getElementById("contenido-progresion") || document.getElementById("lista-progresion");
    if (!contenedor) return;

    const completadosCount = logrosEmpresariales.filter(l => logrosReclamados.includes(l.id)).length;
    const listosParaReclamar = logrosEmpresariales.filter(l => !logrosReclamados.includes(l.id) && l.condicion()).length;
    const porcentajeTotal = Math.round((completadosCount / logrosEmpresariales.length) * 100);

    contenedor.style.cssText = "display:flex; flex-direction:column; gap:22px; width:100%;";

    contenedor.innerHTML = `
        <div style="background:linear-gradient(135deg, #1f2937 0%, #111827 100%); border:1px solid #d6a84f; border-radius:14px; padding:22px; box-shadow:0 8px 25px rgba(0,0,0,0.3);">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:15px; margin-bottom:15px;">
                <div>
                    <span style="font-size:11px; letter-spacing:1px; color:#f5c76b; font-weight:bold;">PROGRESO DEL IMPERIO</span>
                    <h2 style="color:#ffffff; font-size:22px; margin-top:4px;">🏆 ${completadosCount} de ${logrosEmpresariales.length} Logros Completados (${porcentajeTotal}%)</h2>
                </div>
                <div style="background:#111827; border:1px solid ${listosParaReclamar > 0 ? "#4ade80" : "#374151"}; padding:10px 18px; border-radius:10px; text-align:center;">
                    <span style="display:block; font-size:11px; color:#9ca3af;">RECOMPENSAS LISTAS</span>
                    <strong style="font-size:20px; color:${listosParaReclamar > 0 ? "#4ade80" : "#f5c76b"};">${listosParaReclamar}</strong>
                </div>
            </div>

            <div style="width:100%; height:10px; background:#0b0f19; border-radius:99px; overflow:hidden; border:1px solid #374151; margin-bottom:18px;">
                <div style="width:${porcentajeTotal}%; height:100%; background:linear-gradient(90deg, #d6a84f, #f5c76b); transition:width 0.3s ease;"></div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button type="button" class="filtro-logro" data-filtro="todos" style="padding:8px 14px; border-radius:8px; border:1px solid #d6a84f; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroLogrosActual === "todos" ? "#d6a84f" : "#1f2937"}; color:${filtroLogrosActual === "todos" ? "#111827" : "#e5e7eb"};">
                    📋 Todos (${logrosEmpresariales.length})
                </button>
                <button type="button" class="filtro-logro" data-filtro="listos" style="padding:8px 14px; border-radius:8px; border:1px solid #4ade80; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroLogrosActual === "listos" ? "#4ade80" : "#1f2937"}; color:${filtroLogrosActual === "listos" ? "#111827" : "#4ade80"};">
                    🎁 Listos (${listosParaReclamar})
                </button>
                <button type="button" class="filtro-logro" data-filtro="pendientes" style="padding:8px 14px; border-radius:8px; border:1px solid #374151; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroLogrosActual === "pendientes" ? "#374151" : "#1f2937"}; color:#e5e7eb;">
                    ⏳ En curso
                </button>
                <button type="button" class="filtro-logro" data-filtro="completados" style="padding:8px 14px; border-radius:8px; border:1px solid #66512e; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroLogrosActual === "completados" ? "#66512e" : "#1f2937"}; color:#f5c76b;">
                    ✅ Reclamados (${completadosCount})
                </button>
            </div>
        </div>

        <div id="grid-logros" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:18px;"></div>
    `;

    contenedor.querySelectorAll(".filtro-logro").forEach(btn => {
        btn.addEventListener("click", () => {
            filtroLogrosActual = btn.dataset.filtro;
            actualizarProgresion();
        });
    });

    const grid = document.getElementById("grid-logros");

    const logrosFiltrados = logrosEmpresariales.filter(logro => {
        const reclamado = logrosReclamados.includes(logro.id);
        const cumplido = logro.condicion();
        if (filtroLogrosActual === "listos") return cumplido && !reclamado;
        if (filtroLogrosActual === "pendientes") return !cumplido && !reclamado;
        if (filtroLogrosActual === "completados") return reclamado;
        return true;
    });

    if (logrosFiltrados.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1; background:#1f2937; border:1px dashed #4b5563; border-radius:12px; padding:30px; text-align:center; color:#9ca3af;">
                No hay logros en esta categoría todavía.
            </div>
        `;
        return;
    }

    logrosFiltrados.forEach(logro => {

        const reclamado = logrosReclamados.includes(logro.id);
        const cumplido = logro.condicion();
        const porcentajeBarra = reclamado || cumplido ? 100 : obtenerProgresoNumericoLogro(logro);

        const bordeColor = reclamado ? "#66512e" : cumplido ? "#4ade80" : "#374151";
        const sombra = cumplido && !reclamado ? "0 0 20px rgba(74, 222, 128, 0.2)" : "0 4px 14px rgba(0,0,0,0.2)";

        const tarjeta = document.createElement("div");
        tarjeta.style.cssText = `
            background:#1f2937;
            border:1px solid ${bordeColor};
            border-radius:13px;
            padding:20px;
            display:flex;
            flex-direction:column;
            justify-content:space-between;
            gap:14px;
            box-shadow:${sombra};
            opacity:${reclamado ? "0.78" : "1"};
        `;

        tarjeta.innerHTML = `
            <div>
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:10px;">
                    <h3 style="color:#f5c76b; font-size:17px; margin:0;">${logro.titulo}</h3>
                    <span style="font-size:11px; font-weight:bold; padding:4px 10px; border-radius:20px; white-space:nowrap; background:${reclamado ? "#2b2416" : cumplido ? "#123b2b" : "#111827"}; color:${reclamado ? "#f5c76b" : cumplido ? "#4ade80" : "#9ca3af"}; border:1px solid ${bordeColor};">
                        ${reclamado ? "✅ RECLAMADO" : cumplido ? "🎁 ¡LISTO!" : "⏳ EN CURSO"}
                    </span>
                </div>

                <p style="color:#d1d5db; font-size:13px; line-height:1.5; margin-bottom:12px;">${logro.descripcion}</p>

                <div style="margin-bottom:4px; display:flex; justify-content:space-between; font-size:12px; color:#9ca3af;">
                    <span>${logro.progresoTexto()}</span>
                    <strong style="color:#f5c76b;">${porcentajeBarra}%</strong>
                </div>
                <div style="width:100%; height:7px; background:#111827; border-radius:99px; overflow:hidden;">
                    <div style="width:${porcentajeBarra}%; height:100%; background:${reclamado ? "#d6a84f" : cumplido ? "#4ade80" : "#3b82f6"}; border-radius:99px;"></div>
                </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px;">
                <div style="background:#111827; border:1px solid #374151; border-radius:9px; padding:10px 12px;">
                    <span style="display:block; font-size:11px; color:#9ca3af; margin-bottom:3px;">🎁 RECOMPENSA</span>
                    <strong style="font-size:13px; color:#f5c76b;">${logro.textoRecompensa}</strong>
                </div>

                <button
                    type="button"
                    class="btn-reclamar-logro"
                    ${reclamado || !cumplido ? "disabled" : ""}
                    style="width:100%; padding:12px; border:none; border-radius:8px; font-weight:bold; font-size:13px; cursor:${cumplido && !reclamado ? "pointer" : "not-allowed"}; background:${reclamado ? "#263449" : cumplido ? "#4ade80" : "#374151"}; color:${reclamado ? "#9ca3af" : cumplido ? "#111827" : "#9ca3af"};"
                >
                    ${reclamado ? "✔ RECOMPENSA ENTREGADA" : cumplido ? "🎁 RECLAMAR RECOMPENSA" : "🔒 REQUISITOS PENDIENTES"}
                </button>
            </div>
        `;

        const btn = tarjeta.querySelector(".btn-reclamar-logro");
        if (btn && cumplido && !reclamado) {
            btn.addEventListener("click", () => reclamarLogro(logro.id));
        }

        grid.appendChild(tarjeta);

    });

}


// ========================================
// 19. GUARDAR PARTIDA
// ========================================

function guardarPartida() {

    const partida = {

        dinero,
        dineroAcumulado,
        nivel,
        experiencia,
        experienciaNecesaria,
        renacimientos,
        etapaActual,
        logrosReclamados,
        prestamosActivos,
        escudosFiscales: escudosFiscales.map(e => ({ comprado: e.comprado })),
        prestigio,
        inventarioPatrimonio,

        fechaGuardado: Date.now(),

        negocios: negocios.map(negocio => ({

            precio: negocio.precio,
            cantidad: negocio.cantidad,
            multiplicador: negocio.multiplicador,
            mejoraComprada: negocio.mejoraComprada,
            empleados: negocio.empleados,
            gerentes: negocio.gerentes

        })),

        mejorasGenerales: mejorasGenerales.map(mejora => ({

            comprada: mejora.comprada

        }))

    };

    localStorage.setItem(
        "imperioEconomico",
        JSON.stringify(partida)
    );

}


// ========================================
// 20. CARGAR PARTIDA
// ========================================

function cargarPartida() {

    const partidaGuardada =
        localStorage.getItem("imperioEconomico");

    if (!partidaGuardada) return;

    try {

        const partida = JSON.parse(partidaGuardada);

        if (
            typeof partida.dinero !== "number" ||
            !Array.isArray(partida.negocios) ||
            partida.negocios.length !== negocios.length
        ) {

            console.warn("La partida guardada no coincide con esta versión.");

            return;

        }

        dinero = partida.dinero;

        dineroAcumulado = partida.dineroAcumulado ?? dinero;

        nivel = partida.nivel ?? 1;

        experiencia = partida.experiencia ?? 0;

        experienciaNecesaria =
            partida.experienciaNecesaria ?? 100;

        renacimientos = partida.renacimientos ?? 0;

        etapaActual = partida.etapaActual ?? 1;
        logrosReclamados = Array.isArray(partida.logrosReclamados) ? partida.logrosReclamados : [];
        prestamosActivos = Array.isArray(partida.prestamosActivos) ? partida.prestamosActivos : [];

        prestigio = partida.prestigio ?? 0;
        inventarioPatrimonio = Array.isArray(partida.inventarioPatrimonio) ? partida.inventarioPatrimonio : [];

        if (Array.isArray(partida.escudosFiscales)) {
            partida.escudosFiscales.forEach((datos, i) => {
                if (escudosFiscales[i]) {
                    escudosFiscales[i].comprado = Boolean(datos.comprado);
                }
            });
        }

        recalcularMultiplicadorRenacimiento();

        partida.negocios.forEach((datos, indice) => {

            const negocio = negocios[indice];

            negocio.precio = datos.precio ?? negocio.precioInicial;

            negocio.cantidad = datos.cantidad ?? 0;

            negocio.multiplicador = datos.multiplicador ?? 1;

            negocio.mejoraComprada = datos.mejoraComprada ?? false;

            negocio.empleados =
                Array.isArray(datos.empleados)
                    ? datos.empleados
                    : [0, 0, 0, 0];

            negocio.gerentes =
                Array.isArray(datos.gerentes)
                    ? datos.gerentes
                    : [false, false, false];

        });

        if (Array.isArray(partida.mejorasGenerales)) {

            partida.mejorasGenerales.forEach((datos, indice) => {

                if (mejorasGenerales[indice]) {

                    mejorasGenerales[indice].comprada =
                        datos.comprada ?? false;

                }

            });

        }

        calcularMultiplicadorGeneral();

        calcularIngresos();

        if (partida.fechaGuardado) {

            let segundosDesconectado =
                (Date.now() - partida.fechaGuardado) / 1000;

            segundosDesconectado = Math.max(
                0,
                Math.min(segundosDesconectado, 8 * 60 * 60)
            );

            const gananciasOffline =
                ingresosPorSegundo * segundosDesconectado;

            dinero += gananciasOffline;

            dineroAcumulado += Math.max(0, gananciasOffline);

            if (gananciasOffline > 0) {

                alert(
                    "¡Bienvenido nuevamente!\n\n" +
                    "Tus empresas generaron " +
                    formatoDinero(gananciasOffline) +
                    " mientras estabas desconectado."
                );

            }

        }

    } catch (error) {

        console.error("Error al cargar la partida:", error);

    }

}


// ========================================
// 21. TRABAJO MANUAL
// ========================================

const botonTrabajar = document.getElementById("trabajar");

if (botonTrabajar) {

    botonTrabajar.addEventListener("click", () => {

        const ganancia = calcularGananciaPorClic();

        dinero += ganancia;

        dineroAcumulado += ganancia;

        actualizarEstadisticas();
        actualizarRenacimiento();
        actualizarProgresion();

        guardarPartida();

    });

}


// ========================================
// 22. COMPRAR NEGOCIOS (COMPRA MÚLTIPLE)
// ========================================

let cantidadCompra = 1;

function obtenerPrecioNegocioConDescuento(precioBase) {
    return Math.max(1, Math.floor(precioBase * multiplicadorCostoNegocios));
}

function calcularCantidadMaxima(indice) {

    const negocio = negocios[indice];
    const primerPrecio = obtenerPrecioNegocioConDescuento(negocio.precio);
    if (!negocio || dinero < primerPrecio) return 0;

    let saldo = dinero;
    let precio = negocio.precio;
    let cantidad = 0;

    while (saldo >= obtenerPrecioNegocioConDescuento(precio) && cantidad < 10000) {
        saldo -= obtenerPrecioNegocioConDescuento(precio);
        cantidad++;
        precio = Math.floor(precio * 1.15);
    }

    return cantidad;
}

function comprarNegocio(indice) {

    const negocio = negocios[indice];
    if (!negocio) return;

    if (nivel < negocio.nivelNecesario) {
        alert("Necesitás alcanzar el nivel " + negocio.nivelNecesario);
        return;
    }

    const cantidadSolicitada = cantidadCompra === "max"
        ? calcularCantidadMaxima(indice)
        : Math.max(1, Number(cantidadCompra) || 1);

    if (cantidadSolicitada <= 0) {
        alert("No tenés suficiente dinero para comprar este negocio.");
        return;
    }

    let saldoDisponible = dinero;
    let precioActual = negocio.precio;
    let cantidadReal = 0;
    let costoTotal = 0;
    let experienciaTotal = 0;

    while (cantidadReal < cantidadSolicitada && saldoDisponible >= obtenerPrecioNegocioConDescuento(precioActual)) {
        const precioFinal = obtenerPrecioNegocioConDescuento(precioActual);
        costoTotal += precioFinal;
        saldoDisponible -= precioFinal;
        experienciaTotal += experienciaPorCompra(precioFinal);
        precioActual = Math.floor(precioActual * 1.15);
        cantidadReal++;
    }

    if (cantidadReal === 0) {
        alert("No tenés suficiente dinero.");
        return;
    }

    dinero -= costoTotal;
    negocio.cantidad += cantidadReal;
    negocio.precio = precioActual;

    ganarExperiencia(experienciaTotal);
    calcularIngresos();
    actualizarNegocios();
    actualizarPersonal();
    actualizarEstadisticas();
    actualizarRenacimiento();
    actualizarProgresion();
    guardarPartida();
}

function iniciarSelectorCompras() {

    const lista = document.getElementById("lista-negocios");
    if (!lista || !lista.parentElement) return;

    let selector = document.querySelector(".selector-compras");

    if (!selector) {
        selector = document.createElement("div");
        selector.className = "selector-compras";
        selector.innerHTML = `
            <span>UNIDADES POR COMPRA:</span>
            <button type="button" class="boton-cantidad activo" data-cantidad="1">x1</button>
            <button type="button" class="boton-cantidad" data-cantidad="10">x10</button>
            <button type="button" class="boton-cantidad" data-cantidad="100">x100</button>
            <button type="button" class="boton-cantidad" data-cantidad="max">MÁXIMO</button>
        `;
        lista.parentElement.insertBefore(selector, lista);
    }

    selector.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 18px;padding:14px;background:#172033;border:1px solid #b88a35;border-radius:10px;color:#f5c76b;";

    selector.querySelectorAll(".boton-cantidad").forEach(boton => {
        const seleccionado = boton.dataset.cantidad === String(cantidadCompra);
        boton.style.cssText = seleccionado
            ? "padding:9px 14px;border:1px solid #b88a35;border-radius:7px;background:#b88a35;color:#111827;cursor:pointer;font-weight:bold;"
            : "padding:9px 14px;border:1px solid #b88a35;border-radius:7px;background:#263449;color:#fff;cursor:pointer;font-weight:bold;";

        if (boton.dataset.conectado === "si") return;
        boton.dataset.conectado = "si";

        boton.addEventListener("click", () => {
            const valor = boton.dataset.cantidad;
            cantidadCompra = valor === "max" ? "max" : Number(valor);

            selector.querySelectorAll(".boton-cantidad").forEach(b => {
                b.classList.remove("activo");
                b.style.background = "#263449";
                b.style.color = "#fff";
            });

            boton.classList.add("activo");
            boton.style.background = "#b88a35";
            boton.style.color = "#111827";
        });
    });
}


// ========================================
// 23. COMPRAR MEJORAS DE NEGOCIOS
// ========================================

function comprarMejora(indice) {

    const negocio = negocios[indice];

    if (!negocio) return;

    if (negocio.cantidad === 0) {
        alert("Primero necesitás comprar este negocio.");
        return;
    }

    if (negocio.mejoraComprada) {
        alert("Ya compraste esta mejora.");
        return;
    }

    if (dinero < negocio.mejora.precio) {
        alert("No tenés suficiente dinero.");
        return;
    }

    dinero -= negocio.mejora.precio;

    negocio.multiplicador *= negocio.mejora.multiplicador;

    negocio.mejoraComprada = true;

    ganarExperiencia(experienciaPorCompra(negocio.mejora.precio, 0.5));

    calcularIngresos();

    actualizarNegocios();
    actualizarEstadisticas();
    actualizarRenacimiento();

    guardarPartida();

}


// ========================================
// 24. CONTRATAR EMPLEADOS (COMPRA MÚLTIPLE E INDEPENDIENTE)
// ========================================

let cantidadContratacionEmpleados = 1;

function calcularCantidadEmpleadosAContratar(negocio, indiceEmpleado) {
    const empleado = tiposEmpleados[indiceEmpleado];
    if (!negocio || !empleado || negocio.cantidad === 0) return 0;

    const contratadosActual = negocio.empleados[indiceEmpleado];
    const limitePorTipo = obtenerLimiteEmpleados(negocio);
    const espacioDisponible = Math.max(0, limitePorTipo - contratadosActual);

    if (espacioDisponible <= 0) return 0;

    const maxPorDinero = Math.floor(dinero / empleado.precio);
    if (maxPorDinero <= 0) return 0;

    if (cantidadContratacionEmpleados === "max") {
        return Math.min(espacioDisponible, maxPorDinero);
    }

    const solicitados = Math.max(1, Number(cantidadContratacionEmpleados) || 1);
    return Math.min(solicitados, espacioDisponible, maxPorDinero);
}

function contratarEmpleado(indiceNegocio, indiceEmpleado) {

    const negocio = negocios[indiceNegocio];
    const empleado = tiposEmpleados[indiceEmpleado];

    if (!negocio || !empleado) return;

    if (negocio.cantidad === 0) {
        alert("Primero necesitás comprar este negocio.");
        return;
    }

    const contratadosActual = negocio.empleados[indiceEmpleado];
    const limitePorTipo = obtenerLimiteEmpleados(negocio);

    if (contratadosActual >= limitePorTipo) {
        alert(
            "Alcanzaste el límite máximo para " +
            empleado.nombre +
            " en este negocio (" + limitePorTipo + ").\n" +
            "Comprá más unidades del negocio para ampliar la capacidad."
        );
        return;
    }

    const cantidadReal = calcularCantidadEmpleadosAContratar(negocio, indiceEmpleado);

    if (cantidadReal <= 0) {
        alert("No tenés suficiente dinero.");
        return;
    }

    const costoTotal = cantidadReal * empleado.precio;

    dinero -= costoTotal;
    negocio.empleados[indiceEmpleado] += cantidadReal;

    ganarExperiencia(experienciaPorCompra(costoTotal, 0.4));

    calcularIngresos();

    actualizarPersonal();
    actualizarNegocios();
    actualizarEstadisticas();
    actualizarProgresion();

    guardarPartida();

}


// ========================================
// 25. CONTRATAR GERENTES (INDEPENDIENTES)
// ========================================

function contratarGerente(indiceNegocio, indiceGerente) {

    const negocio = negocios[indiceNegocio];
    const gerente = tiposGerentes[indiceGerente];

    if (!negocio || !gerente) return;

    if (negocio.cantidad === 0) {
        alert("Primero necesitás comprar este negocio.");
        return;
    }

    if (!Array.isArray(negocio.gerentes)) {
        negocio.gerentes = [false, false, false];
    }

    if (negocio.gerentes[indiceGerente]) {
        alert("Este gerente ya está contratado en este negocio.");
        return;
    }

    if (dinero < gerente.precio) {
        alert("No tenés suficiente dinero.");
        return;
    }

    dinero -= gerente.precio;

    negocio.gerentes[indiceGerente] = true;

    ganarExperiencia(experienciaPorCompra(gerente.precio, 0.6));

    calcularIngresos();

    actualizarPersonal();
    actualizarNegocios();
    actualizarEstadisticas();

    guardarPartida();

}


// ========================================
// 26. MOSTRAR NEGOCIOS
// ========================================

function actualizarNegocios() {

    const contenedor = document.getElementById("lista-negocios");

    if (!contenedor) return;

    iniciarSelectorCompras();

    contenedor.innerHTML = "";

    negocios.forEach((negocio, indice) => {

        const desbloqueado = nivel >= negocio.nivelNecesario;
        const precioMostrar = obtenerPrecioNegocioConDescuento(negocio.precio);

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-negocio";

        tarjeta.innerHTML = `

            <h3>${negocio.nombre}</h3>

            <p>${negocio.descripcion}</p>

            <p>Precio: ${formatoDinero(precioMostrar)}</p>

            <p>Ingresos por unidad: ${formatoDinero(negocio.ingreso)}</p>

            <p>Unidades compradas: ${negocio.cantidad}</p>

            <p>Nivel necesario: ${negocio.nivelNecesario}</p>

            <p>Empleados totales: ${contarEmpleados(negocio)} / ${obtenerLimiteEmpleados(negocio) * tiposEmpleados.length}</p>

            ${
                desbloqueado
                ? `
                    <button class="boton-comprar" data-indice="${indice}">
                        Comprar
                    </button>
                `
                : `
                    <p>🔒 Desbloqueado en nivel ${negocio.nivelNecesario}</p>
                `
            }

            <button
                class="boton-mejora"
                data-indice="${indice}"
                ${negocio.cantidad === 0 || negocio.mejoraComprada ? "disabled" : ""}
            >
                ${
                    negocio.mejoraComprada
                    ? "Mejora comprada"
                    : "Mejora: " + negocio.mejora.nombre + " (" + formatoDinero(negocio.mejora.precio) + ")"
                }
            </button>

        `;

        contenedor.appendChild(tarjeta);

    });

    contenedor.querySelectorAll(".boton-comprar").forEach(boton => {

        boton.addEventListener("click", () => {

            comprarNegocio(Number(boton.dataset.indice));

        });

    });

    contenedor.querySelectorAll(".boton-mejora").forEach(boton => {

        boton.addEventListener("click", () => {

            comprarMejora(Number(boton.dataset.indice));

        });

    });

}


// ========================================
// 27. FUNCIONES AUXILIARES
// ========================================

function formatoDineroDetallado(valor) {

    if (!Number.isFinite(valor)) return "$0";

    return "$" + valor.toLocaleString("es-AR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });

}


// ========================================
// 28. SISTEMA DE RENACIMIENTO CON REQUISITOS
// ========================================

const requisitosRenacimiento = [
    {
        costo: 500000,
        nivelNecesario: 8,
        empresaIndice: 4
    },
    {
        costo: 5000000,
        nivelNecesario: 14,
        empresaIndice: 6
    },
    {
        costo: 50000000,
        nivelNecesario: 20,
        empresaIndice: 9
    },
    {
        costo: 500000000,
        nivelNecesario: 26,
        empresaIndice: 12
    },
    {
        costo: 5000000000,
        nivelNecesario: 34,
        empresaIndice: 16
    },
    {
        costo: 50000000000,
        nivelNecesario: 42,
        empresaIndice: 20
    },
    {
        costo: 250000000000,
        nivelNecesario: 48,
        empresaIndice: 21
    }
];

function obtenerRequisitosRenacimiento() {

    if (renacimientos < requisitosRenacimiento.length) {
        return requisitosRenacimiento[renacimientos];
    }

    const extra = renacimientos - requisitosRenacimiento.length + 1;
    const ultimo = requisitosRenacimiento[requisitosRenacimiento.length - 1];

    return {
        costo: Math.floor(ultimo.costo * Math.pow(3, extra)),
        nivelNecesario: ultimo.nivelNecesario + (extra * 5),
        empresaIndice: 21
    };

}

function cumpleRequisitosRenacimiento() {

    const req = obtenerRequisitosRenacimiento();
    const empresaRequerida = negocios[req.empresaIndice];

    const cumpleDinero = dinero >= req.costo;
    const cumpleNivel = nivel >= req.nivelNecesario;
    const cumpleEmpresa = empresaRequerida && empresaRequerida.cantidad > 0;

    return {
        req,
        empresaRequerida,
        cumpleDinero,
        cumpleNivel,
        cumpleEmpresa,
        puedeRenacer: cumpleDinero && cumpleNivel && cumpleEmpresa
    };

}

function actualizarRenacimiento() {

    const datos = cumpleRequisitosRenacimiento();
    const { req, empresaRequerida, cumpleDinero, cumpleNivel, cumpleEmpresa, puedeRenacer } = datos;

    const bonificacion = document.getElementById("bonificacion-renacimiento");
    const cantidad = document.getElementById("cantidad-renacimientos");
    const estado = document.getElementById("estado-renacimiento");
    const boton = document.getElementById("boton-renacimiento");

    const reqDineroEl = document.getElementById("req-renacimiento-dinero");
    const reqNivelEl = document.getElementById("req-renacimiento-nivel");
    const reqEmpresaEl = document.getElementById("req-renacimiento-empresa");

    const bonoPrestigioPct = Math.round(obtenerBonoRenacimientoPorPrestigio() * 100);
    const bonoTotalPct = (renacimientos * 25) + bonoPrestigioPct;

    if (bonificacion) {
        bonificacion.innerHTML = `+${bonoTotalPct}%` +
            (bonoPrestigioPct > 0 ? ` <span style="font-size:13px; color:#f5c76b;">(+${bonoPrestigioPct}% por Prestigio)</span>` : "");
    }

    if (cantidad) {
        cantidad.textContent = renacimientos;
    }

    if (reqDineroEl) {
        reqDineroEl.innerHTML = `${cumpleDinero ? "✅" : "❌"} 💰 Capital requerido: <strong>${formatoDinero(req.costo)}</strong> (Tenés: ${formatoDinero(dinero)})`;
        reqDineroEl.style.color = cumpleDinero ? "#4ade80" : "#f87171";
    }

    if (reqNivelEl) {
        reqNivelEl.innerHTML = `${cumpleNivel ? "✅" : "❌"} ⭐ Nivel requerido: <strong>${req.nivelNecesario}</strong> (Actual: ${nivel})`;
        reqNivelEl.style.color = cumpleNivel ? "#4ade80" : "#f87171";
    }

    if (reqEmpresaEl && empresaRequerida) {
        reqEmpresaEl.innerHTML = `${cumpleEmpresa ? "✅" : "❌"} 🏢 Empresa requerida: <strong>${empresaRequerida.nombre}</strong> (${cumpleEmpresa ? "Comprada" : "Sin comprar"})`;
        reqEmpresaEl.style.color = cumpleEmpresa ? "#4ade80" : "#f87171";
    }

    if (estado) {
        estado.textContent = puedeRenacer
            ? "✅ ¡Cumplís todos los requisitos! Conservás tu Prestigio y tus 2 bienes más valiosos como Patrimonio Familiar."
            : "Completá todos los requisitos marcados en rojo para desbloquear el renacimiento.";
    }

    if (boton) {
        boton.disabled = !puedeRenacer;
        if (!boton.dataset.conectado) {
            boton.dataset.conectado = "si";
            boton.addEventListener("click", realizarRenacimiento);
        }
    }

}

function realizarRenacimiento() {

    const datos = cumpleRequisitosRenacimiento();

    if (!datos.puedeRenacer) {
        alert("Todavía no cumplís todos los requisitos para renacer.");
        return;
    }

    const confirmar = confirm(
        "¿Estás seguro de realizar el renacimiento #" + (renacimientos + 1) + "?\n\n" +
        "Vas a perder tu dinero, negocios, empleados y mejoras.\n" +
        "Conservás tu ✨ Prestigio (" + prestigio + " pts) y hasta 2 bienes de lujo más valiosos como herencia.\n\n" +
        "A cambio, recibirás un multiplicador permanente del +25% en todos tus ingresos."
    );

    if (!confirmar) return;

    if (subastaActiva) {
        clearInterval(intervaloSubastaID);
        inventarioPatrimonio.push(subastaActiva.bien);
        subastaActiva = null;
    }

    // Herencia de Patrimonio: conserva los 2 bienes de mayor valor actual
    if (inventarioPatrimonio.length > 2) {
        inventarioPatrimonio.sort((a, b) => b.valorActual - a.valorActual);
        inventarioPatrimonio = inventarioPatrimonio.slice(0, 2);
    }

    prestamosActivos = [];
    escudosFiscales.forEach(e => { e.comprado = false; });

    renacimientos++;
    recalcularMultiplicadorRenacimiento();

    dinero = 100;
    dineroAcumulado = 100;

    nivel = 1;
    experiencia = 0;
    experienciaNecesaria = 100;

    etapaActual = 1;

    negocios.forEach(negocio => {
        negocio.precio = negocio.precioInicial;
        negocio.cantidad = 0;
        negocio.multiplicador = 1;
        negocio.mejoraComprada = false;
        negocio.empleados = [0, 0, 0, 0];
        negocio.gerentes = [false, false, false];
    });

    mejorasGenerales.forEach(mejora => {
        mejora.comprada = false;
    });

    calcularMultiplicadorGeneral();
    calcularIngresos();

    actualizarEstadisticas();
    actualizarNivel();
    actualizarNegocios();
    actualizarPersonal();
    actualizarMejorasGenerales();
    actualizarRenacimiento();
    actualizarProgresion();
    actualizarPatrimonio();

    guardarPartida();

    alert(
        "¡Renacimiento completado!\n\n" +
        "Renacimientos: " + renacimientos + "\n" +
        "Nuevo multiplicador total (incluyendo Prestigio): x" + multiplicadorRenacimiento.toFixed(2)
    );

}


// ========================================
// 29. MOSTRAR PERSONAL (DISEÑO LISTA RR.HH. HORIZONTAL)
// ========================================

let empresaPersonalSeleccionada = 0;

function actualizarPersonal() {

    const lista = document.getElementById("lista-personal");

    if (!lista) return;

    if (!negocios[empresaPersonalSeleccionada] || negocios[empresaPersonalSeleccionada].cantidad === 0) {
        const primeraComprada = negocios.findIndex(n => n.cantidad > 0);
        if (primeraComprada !== -1) {
            empresaPersonalSeleccionada = primeraComprada;
        }
    }

    lista.innerHTML = "";

    lista.style.cssText = "display:flex; flex-direction:column; gap:20px; width:100%;";

    const barraPestanas = document.createElement("div");
    barraPestanas.className = "pestanas-empresas";
    barraPestanas.style.cssText = "display:flex; flex-wrap:wrap; gap:8px; background:#151b27; padding:14px; border-radius:12px; border:1px solid #374151;";

    negocios.forEach((negocio, indice) => {
        const activa = indice === empresaPersonalSeleccionada;
        const comprada = negocio.cantidad > 0;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.style.cssText = `
            width:auto;
            margin:0;
            padding:9px 14px;
            border-radius:8px;
            font-size:13px;
            font-weight:bold;
            cursor:pointer;
            border:1px solid ${activa ? "#f5c76b" : "#374151"};
            background:${activa ? "#d6a84f" : "#1f2937"};
            color:${activa ? "#111827" : "#e5e7eb"};
            opacity:${comprada ? "1" : "0.55"};
        `;
        btn.innerHTML = comprada
            ? `${negocio.nombre} <span style="opacity:0.8; font-size:12px;">(${negocio.cantidad})</span>`
            : `🔒 ${negocio.nombre}`;

        btn.addEventListener("click", () => {
            empresaPersonalSeleccionada = indice;
            actualizarPersonal();
        });

        barraPestanas.appendChild(btn);
    });

    lista.appendChild(barraPestanas);

    const negocio = negocios[empresaPersonalSeleccionada];
    if (!negocio) return;

    const panel = document.createElement("div");
    panel.style.cssText = "background:#1f2937; border:1px solid #374151; border-radius:14px; padding:24px; display:flex; flex-direction:column; gap:20px;";

    if (negocio.cantidad === 0) {
        panel.innerHTML = `
            <div style="text-align:center; padding:30px 15px;">
                <h3 style="color:#f5c76b; font-size:22px; margin-bottom:8px;">🔒 ${negocio.nombre}</h3>
                <p style="color:#d1d5db; margin-bottom:6px;">Todavía no compraste ninguna unidad de este negocio.</p>
                <p style="color:#9ca3af;">Nivel necesario para desbloquearlo: <strong style="color:#f5c76b;">${negocio.nivelNecesario}</strong></p>
            </div>
        `;
        lista.appendChild(panel);
        return;
    }

    const limitePorTipo = obtenerLimiteEmpleados(negocio);
    const totalPlantilla = contarEmpleados(negocio);
    const capacidadTotal = limitePorTipo * tiposEmpleados.length;

    panel.innerHTML = `

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; border-bottom:1px solid #374151; padding-bottom:16px;">
            <div>
                <h3 style="color:#f5c76b; font-size:22px; margin:0 0 4px 0;">${negocio.nombre}</h3>
                <p style="color:#9ca3af; font-size:13px; margin:0;">${negocio.descripcion}</p>
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <div style="background:#111827; border:1px solid #374151; padding:8px 14px; border-radius:9px; font-size:12px; color:#d1d5db;">
                    Sucursales: <strong style="color:#f5c76b;">${negocio.cantidad}</strong>
                </div>
                <div style="background:#111827; border:1px solid #374151; padding:8px 14px; border-radius:9px; font-size:12px; color:#d1d5db;">
                    Plantilla total: <strong style="color:#4ade80;">${totalPlantilla} / ${capacidadTotal}</strong>
                </div>
            </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <h4 style="color:#ffffff; font-size:16px; margin:0;">👷 Plantilla de empleados</h4>

            <div style="display:inline-flex; align-items:center; flex-wrap:wrap; gap:6px; background:#111827; border:1px solid #b88a35; border-radius:9px; padding:6px 10px;">
                <span style="font-size:11px; font-weight:bold; color:#f5c76b; margin-right:4px;">CONTRATAR:</span>
                ${["1", "10", "100", "max"].map(val => {
                    const activo = String(cantidadContratacionEmpleados) === val;
                    const etiqueta = val === "max" ? "MÁX" : "x" + val;
                    return `
                        <button
                            type="button"
                            class="boton-cantidad-personal"
                            data-cantidad="${val}"
                            style="width:auto; margin:0; padding:6px 11px; border:1px solid #b88a35; border-radius:6px; cursor:pointer; font-weight:bold; font-size:12px; background:${activo ? "#b88a35" : "#1f2937"}; color:${activo ? "#111827" : "#ffffff"};"
                        >
                            ${etiqueta}
                        </button>
                    `;
                }).join("")}
            </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">

            ${tiposEmpleados.map((empleado, i) => {

                const contratadosTipo = negocio.empleados[i];
                const lleno = contratadosTipo >= limitePorTipo;
                const espacioRestante = Math.max(0, limitePorTipo - contratadosTipo);
                const porcentajeCupo = Math.min(100, Math.round((contratadosTipo / limitePorTipo) * 100));

                const cantidadVisual = lleno
                    ? 0
                    : cantidadContratacionEmpleados === "max"
                    ? Math.max(1, calcularCantidadEmpleadosAContratar(negocio, i))
                    : Math.min(Number(cantidadContratacionEmpleados), espacioRestante);

                const costoLote = cantidadVisual * empleado.precio;
                const puedePagar = !lleno && dinero >= costoLote && cantidadVisual > 0;
                const sueldoReal = empleado.sueldo * multiplicadorSueldos;

                return `
                    <div style="background:#111827; border:1px solid ${lleno ? "#66512e" : puedePagar ? "#374151" : "#262f3f"}; border-radius:11px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">

                        <div style="flex:1 1 260px; min-width:220px;">
                            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
                                <strong style="color:#f5c76b; font-size:16px;">${empleado.nombre}</strong>
                                <span style="background:#123b2b; color:#4ade80; border:1px solid #166534; font-size:11px; font-weight:bold; padding:2px 8px; border-radius:20px;">
                                    +${Math.round(empleado.bonificacion * 100)}% producción
                                </span>
                                <span style="color:#9ca3af; font-size:12px;">
                                    Sueldo: ${formatoDineroDetallado(sueldoReal)}/s
                                </span>
                            </div>

                            <div style="display:flex; align-items:center; gap:10px;">
                                <div style="flex:1; max-width:240px; height:7px; background:#1f2937; border-radius:99px; overflow:hidden;">
                                    <div style="width:${porcentajeCupo}%; height:100%; background:${lleno ? "#f5c76b" : "#4ade80"};"></div>
                                </div>
                                <span style="font-size:12px; color:#d1d5db;">
                                    <strong>${contratadosTipo}</strong> / ${limitePorTipo}
                                </span>
                            </div>
                        </div>

                        <div style="flex:0 0 auto;">
                            <button
                                type="button"
                                class="contratar"
                                data-empleado="${i}"
                                ${lleno || !puedePagar ? "disabled" : ""}
                                style="width:auto; min-width:195px; margin:0; padding:11px 16px; border:none; border-radius:8px; font-weight:bold; font-size:13px; cursor:${puedePagar ? "pointer" : "not-allowed"}; background:${lleno ? "#2b2416" : puedePagar ? "#d6a84f" : "#374151"}; color:${lleno ? "#f5c76b" : puedePagar ? "#111827" : "#9ca3af"};"
                            >
                                ${
                                    lleno
                                    ? "✔ CUPO COMPLETO"
                                    : `CONTRATAR x${cantidadVisual} • ${formatoDinero(costoLote)}`
                                }
                            </button>
                        </div>

                    </div>
                `;
            }).join("")}

        </div>

        <div style="border-top:1px solid #374151; padding-top:18px;">
            <h4 style="color:#ffffff; font-size:16px; margin:0 0 12px 0;">💼 Gerencia empresarial</h4>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">

                ${tiposGerentes.map((gerente, i) => {

                    const usaArrayGerentes = Array.isArray(negocio.gerentes);
                    const contratado = usaArrayGerentes
                        ? Boolean(negocio.gerentes[i])
                        : negocio.gerente === i;
                    const bloqueadoJerarquia = !usaArrayGerentes && negocio.gerente > i;
                    const deshabilitado = usaArrayGerentes
                        ? (contratado || dinero < gerente.precio)
                        : (negocio.gerente >= i || dinero < gerente.precio);

                    return `
                        <div style="background:#111827; border:1px solid ${contratado ? "#4ade80" : "#374151"}; border-radius:11px; padding:15px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
                            <div>
                                <strong style="display:block; color:#f5c76b; font-size:15px; margin-bottom:6px;">${gerente.nombre}</strong>
                                <p style="color:#d1d5db; font-size:12px; margin:0 0 4px 0;">
                                    Bonificación: <strong style="color:#4ade80;">+${Math.round(gerente.bonificacion * 100)}%</strong>
                                </p>
                                <p style="color:#9ca3af; font-size:12px; margin:0;">
                                    Sueldo: ${formatoDineroDetallado(gerente.sueldo * multiplicadorSueldos)}/s
                                </p>
                            </div>

                            <button
                                type="button"
                                class="contratar-gerente"
                                data-gerente="${i}"
                                ${deshabilitado ? "disabled" : ""}
                                style="width:100%; margin:0; padding:10px; border:none; border-radius:7px; font-weight:bold; font-size:12px; cursor:${deshabilitado ? "not-allowed" : "pointer"}; background:${contratado ? "#123b2b" : !deshabilitado ? "#d6a84f" : "#374151"}; color:${contratado ? "#4ade80" : !deshabilitado ? "#111827" : "#9ca3af"};"
                            >
                                ${
                                    contratado
                                    ? "✅ CONTRATADO"
                                    : bloqueadoJerarquia
                                    ? "CATEGORÍA SUPERADA"
                                    : `CONTRATAR • ${formatoDinero(gerente.precio)}`
                                }
                            </button>
                        </div>
                    `;

                }).join("")}

            </div>
        </div>

    `;

    panel.querySelectorAll(".boton-cantidad-personal").forEach(boton => {
        boton.addEventListener("click", () => {
            const val = boton.dataset.cantidad;
            cantidadContratacionEmpleados = val === "max" ? "max" : Number(val);
            actualizarPersonal();
        });
    });

    panel.querySelectorAll(".contratar").forEach(boton => {
        boton.addEventListener("click", () => {
            contratarEmpleado(
                empresaPersonalSeleccionada,
                Number(boton.dataset.empleado)
            );
        });
    });

    panel.querySelectorAll(".contratar-gerente").forEach(boton => {
        boton.addEventListener("click", () => {
            contratarGerente(
                empresaPersonalSeleccionada,
                Number(boton.dataset.gerente)
            );
        });
    });

    lista.appendChild(panel);

}


// ========================================
// 30. COMPRAR MEJORAS GENERALES
// ========================================

function comprarMejoraGeneral(indice) {

    const mejora = mejorasGenerales[indice];

    if (!mejora || mejora.comprada) return;

    if (nivel < mejora.nivelNecesario) {
        alert("Necesitás alcanzar el nivel " + mejora.nivelNecesario + " para desbloquear esta mejora.");
        return;
    }

    if (dinero < mejora.precio) {
        alert("No tenés suficiente dinero.");
        return;
    }

    dinero -= mejora.precio;

    mejora.comprada = true;

    ganarExperiencia(
        experienciaPorCompra(mejora.precio, 0.5)
    );

    calcularMultiplicadorGeneral();

    calcularIngresos();

    actualizarNegocios();
    actualizarPersonal();
    actualizarEstadisticas();
    actualizarMejorasGenerales();
    actualizarRenacimiento();
    actualizarProgresion();
    actualizarTodoMercado();

    guardarPartida();

}


// ========================================
// 31. MOSTRAR MEJORAS GENERALES (DISEÑO PREMIUM)
// ========================================

let filtroMejorasActual = "todas";

function actualizarMejorasGenerales() {

    const lista = document.getElementById("lista-mejoras");

    if (!lista) return;

    const compradasCount = mejorasGenerales.filter(m => m.comprada).length;
    const disponiblesCount = mejorasGenerales.filter(m => !m.comprada && nivel >= m.nivelNecesario && dinero >= m.precio).length;

    lista.style.cssText = "display:flex; flex-direction:column; gap:22px; width:100%;";

    lista.innerHTML = `
        <div style="background:linear-gradient(135deg, #1f2937 0%, #111827 100%); border:1px solid #d6a84f; border-radius:14px; padding:22px; box-shadow:0 8px 25px rgba(0,0,0,0.3);">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:15px; margin-bottom:16px;">
                <div>
                    <span style="font-size:11px; letter-spacing:1px; color:#f5c76b; font-weight:bold;">I+D Y EXPANSIÓN CORPORATIVA</span>
                    <h2 style="color:#ffffff; font-size:22px; margin-top:4px;">⬆️ ${compradasCount} / ${mejorasGenerales.length} Mejoras Adquiridas</h2>
                </div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <div style="background:#111827; border:1px solid #374151; padding:10px 14px; border-radius:10px; text-align:center;">
                        <span style="display:block; font-size:10px; color:#9ca3af;">CLIC MANUAL</span>
                        <strong style="font-size:16px; color:#4ade80;">+${formatoDinero(calcularGananciaPorClic())}</strong>
                    </div>
                    <div style="background:#111827; border:1px solid #374151; padding:10px 14px; border-radius:10px; text-align:center;">
                        <span style="display:block; font-size:10px; color:#9ca3af;">SUELDOS</span>
                        <strong style="font-size:16px; color:#60a5fa;">${Math.round(multiplicadorSueldos * 100)}%</strong>
                    </div>
                    <div style="background:#111827; border:1px solid #d6a84f; padding:10px 14px; border-radius:10px; text-align:center;">
                        <span style="display:block; font-size:10px; color:#9ca3af;">MULT. INGRESOS</span>
                        <strong style="font-size:16px; color:#f5c76b;">x${multiplicadorGeneral.toFixed(2)}</strong>
                    </div>
                </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button type="button" class="filtro-mejora" data-filtro="todas" style="padding:8px 14px; border-radius:8px; border:1px solid #d6a84f; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroMejorasActual === "todas" ? "#d6a84f" : "#1f2937"}; color:${filtroMejorasActual === "todas" ? "#111827" : "#e5e7eb"};">
                    📋 Todas (${mejorasGenerales.length})
                </button>
                <button type="button" class="filtro-mejora" data-filtro="disponibles" style="padding:8px 14px; border-radius:8px; border:1px solid #4ade80; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroMejorasActual === "disponibles" ? "#4ade80" : "#1f2937"}; color:${filtroMejorasActual === "disponibles" ? "#111827" : "#4ade80"};">
                    ⚡ Listas para comprar (${disponiblesCount})
                </button>
                <button type="button" class="filtro-mejora" data-filtro="pendientes" style="padding:8px 14px; border-radius:8px; border:1px solid #374151; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroMejorasActual === "pendientes" ? "#374151" : "#1f2937"}; color:#e5e7eb;">
                    🔒 Sin comprar
                </button>
                <button type="button" class="filtro-mejora" data-filtro="compradas" style="padding:8px 14px; border-radius:8px; border:1px solid #66512e; cursor:pointer; font-weight:bold; font-size:12px; background:${filtroMejorasActual === "compradas" ? "#66512e" : "#1f2937"}; color:#f5c76b;">
                    ✅ Adquiridas (${compradasCount})
                </button>
            </div>
        </div>

        <div id="grid-mejoras" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:18px;"></div>
    `;

    lista.querySelectorAll(".filtro-mejora").forEach(btn => {
        btn.addEventListener("click", () => {
            filtroMejorasActual = btn.dataset.filtro;
            actualizarMejorasGenerales();
        });
    });

    const grid = document.getElementById("grid-mejoras");

    const mejorasFiltradas = mejorasGenerales
        .map((mejora, indice) => ({ mejora, indice }))
        .filter(({ mejora }) => {
            if (filtroMejorasActual === "disponibles") {
                return !mejora.comprada && nivel >= mejora.nivelNecesario && dinero >= mejora.precio;
            }
            if (filtroMejorasActual === "pendientes") return !mejora.comprada;
            if (filtroMejorasActual === "compradas") return mejora.comprada;
            return true;
        });

    if (mejorasFiltradas.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1; background:#1f2937; border:1px dashed #4b5563; border-radius:12px; padding:30px; text-align:center; color:#9ca3af;">
                No hay mejoras en esta categoría en este momento.
            </div>
        `;
        return;
    }

    mejorasFiltradas.forEach(({ mejora, indice }) => {

        const desbloqueadaNivel = nivel >= mejora.nivelNecesario;
        const puedeComprar = !mejora.comprada && desbloqueadaNivel && dinero >= mejora.precio;

        const bordeColor = mejora.comprada
            ? "#66512e"
            : puedeComprar
            ? "#4ade80"
            : "#374151";

        const sombra = puedeComprar
            ? "0 0 20px rgba(74, 222, 128, 0.18)"
            : "0 4px 14px rgba(0,0,0,0.2)";

        const tarjeta = document.createElement("div");
        tarjeta.style.cssText = `
            background:#1f2937;
            border:1px solid ${bordeColor};
            border-radius:13px;
            padding:20px;
            display:flex;
            flex-direction:column;
            justify-content:space-between;
            gap:14px;
            box-shadow:${sombra};
            opacity:${mejora.comprada ? "0.78" : "1"};
        `;

        tarjeta.innerHTML = `
            <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                    <span style="font-size:11px; font-weight:bold; padding:3px 9px; border-radius:6px; background:#111827; color:#f5c76b; border:1px solid #374151;">
                        ${mejora.categoria.toUpperCase()}
                    </span>
                    <span style="font-size:12px; font-weight:bold; color:${desbloqueadaNivel ? "#4ade80" : "#f87171"};">
                        ${desbloqueadaNivel ? `⭐ Nivel ${mejora.nivelNecesario}` : `🔒 Requiere Nivel ${mejora.nivelNecesario}`}
                    </span>
                </div>

                <h3 style="color:#f5c76b; font-size:18px; margin:0 0 8px 0;">${mejora.nombre}</h3>
                <p style="color:#d1d5db; font-size:13px; line-height:1.5; margin:0;">${mejora.descripcion}</p>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px;">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; background:#111827; border:1px solid #374151; border-radius:9px; padding:10px 12px;">
                    <div>
                        <span style="display:block; font-size:11px; color:#9ca3af;">COSTO</span>
                        <strong style="font-size:14px; color:#ffffff;">${formatoDinero(mejora.precio)}</strong>
                    </div>
                    <div style="text-align:right;">
                        <span style="display:block; font-size:11px; color:#9ca3af;">BENEFICIO</span>
                        <strong style="font-size:13px; color:#4ade80;">${mejora.efectoTexto}</strong>
                    </div>
                </div>

                <button
                    type="button"
                    ${mejora.comprada || !puedeComprar ? "disabled" : ""}
                    style="width:100%; padding:12px; border:none; border-radius:8px; font-weight:bold; font-size:13px; cursor:${puedeComprar ? "pointer" : "not-allowed"}; background:${mejora.comprada ? "#263449" : puedeComprar ? "#d6a84f" : "#374151"}; color:${mejora.comprada ? "#9ca3af" : puedeComprar ? "#111827" : "#9ca3af"};"
                >
                    ${
                        mejora.comprada
                        ? "✔ MEJORA ADQUIRIDA"
                        : !desbloqueadaNivel
                        ? `🔒 BLOQUEADA (NIVEL ${mejora.nivelNecesario})`
                        : dinero < mejora.precio
                        ? `FALTAN ${formatoDinero(mejora.precio - dinero)}`
                        : "⬆️ COMPRAR MEJORA"
                    }
                </button>
            </div>
        `;

        const btn = tarjeta.querySelector("button");
        if (btn && puedeComprar) {
            btn.addEventListener("click", () => comprarMejoraGeneral(indice));
        }

        grid.appendChild(tarjeta);

    });

}


// ========================================
// 32. SISTEMA DE INVERSIONES
// ========================================

let inversiones = [

    {
        nombre: "🏦 Plazo fijo",
        descripcion: "Inversión conservadora.",
        precioBase: 10000,
        precio: 10000,
        porcentaje: 0.02,
        intervalo: 60,
        nivel: 1,
        volatilidad: 0.003,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [10000],
        variacion: 0
    },

    {
        nombre: "📈 Acciones",
        descripcion: "Participaciones en empresas.",
        precioBase: 50000,
        precio: 50000,
        porcentaje: 0.05,
        intervalo: 90,
        nivel: 5,
        volatilidad: 0.025,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [50000],
        variacion: 0
    },

    {
        nombre: "🏢 Bienes raíces",
        descripcion: "Propiedades e inversiones inmobiliarias.",
        precioBase: 250000,
        precio: 250000,
        porcentaje: 0.03,
        intervalo: 45,
        nivel: 10,
        volatilidad: 0.008,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [250000],
        variacion: 0
    },

    {
        nombre: "🪙 Fondo de inversión",
        descripcion: "Cartera diversificada de activos.",
        precioBase: 1000000,
        precio: 1000000,
        porcentaje: 0.08,
        intervalo: 120,
        nivel: 15,
        volatilidad: 0.015,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [1000000],
        variacion: 0
    },

    {
        nombre: "🌎 Fondo internacional",
        descripcion: "Inversiones en mercados internacionales.",
        precioBase: 10000000,
        precio: 10000000,
        porcentaje: 0.12,
        intervalo: 180,
        nivel: 20,
        volatilidad: 0.035,
        cantidad: 0,
        costoPromedio: 0,
        tiempo: 0,
        historial: [10000000],
        variacion: 0
    }

];


// ========================================
// 33. ESTADÍSTICAS DEL MERCADO
// ========================================

let gananciasInversiones = 0;
let gananciasRealizadas = 0;
let operacionesMercado = 0;


// ========================================
// 34. FORMATO DE PORCENTAJES
// ========================================

function formatoPorcentaje(valor) {

    const signo = valor > 0 ? "+" : "";

    return signo + valor.toFixed(2) + "%";

}


// ========================================
// 35. COMPRAR ACTIVOS
// ========================================

function comprarInversion(indice) {

    const inversion = inversiones[indice];

    if (!inversion) return;

    if (nivel < inversion.nivel) {

        alert(
            "Necesitás alcanzar el nivel " +
            inversion.nivel
        );

        return;

    }

    const precioCompra = inversion.precio;

    if (dinero < precioCompra) {

        alert("No tenés suficiente dinero.");

        return;

    }

    dinero -= precioCompra;

    const capitalAnterior =
        inversion.cantidad * inversion.costoPromedio;

    inversion.cantidad++;

    ganarExperiencia(
        experienciaPorCompra(precioCompra, 0.25)
    );

    inversion.costoPromedio =
        (capitalAnterior + precioCompra) /
        inversion.cantidad;

    operacionesMercado++;

    actualizarTodoMercado();

    guardarInversiones();
    guardarPartida();

}


// ========================================
// 36. VENDER ACTIVOS
// ========================================

function venderInversion(indice) {

    const inversion = inversiones[indice];

    if (!inversion || inversion.cantidad <= 0) return;

    const precioVenta = inversion.precio;

    const resultado =
        precioVenta - inversion.costoPromedio;

    gananciasRealizadas += resultado;

    dinero += precioVenta;

    inversion.cantidad--;

    if (inversion.cantidad === 0) {
        inversion.costoPromedio = 0;
    }

    operacionesMercado++;

    actualizarTodoMercado();

    guardarInversiones();
    guardarPartida();

}


// ========================================
// 37. ACTUALIZAR COTIZACIONES
// ========================================

function actualizarCotizaciones() {

    inversiones.forEach(inversion => {

        const precioAnterior = inversion.precio;

        const movimiento =
            (Math.random() * 2 - 1) *
            inversion.volatilidad;

        inversion.precio *= (1 + movimiento);

        inversion.precio = Math.max(
            inversion.precioBase * 0.35,
            inversion.precio
        );

        inversion.variacion =
            ((inversion.precio - precioAnterior) /
            precioAnterior) * 100;

        inversion.historial.push(inversion.precio);

        if (inversion.historial.length > 40) {
            inversion.historial.shift();
        }

    });

    actualizarTodoMercado();

    guardarInversiones();

}


// ========================================
// 38. RENDIMIENTOS AUTOMÁTICOS
// ========================================

function procesarInversiones() {

    inversiones.forEach(inversion => {

        if (inversion.cantidad <= 0) return;

        inversion.tiempo++;

        if (inversion.tiempo >= inversion.intervalo) {

            const ganancia =
                inversion.precio *
                inversion.porcentaje *
                inversion.cantidad *
                multiplicadorBolsa;

            dinero += ganancia;

            dineroAcumulado += ganancia;

            gananciasInversiones += ganancia;

            inversion.tiempo = 0;

        }

    });

    actualizarTodoMercado();

    guardarInversiones();
    guardarPartida();

}


// ========================================
// 39. CALCULAR CAPITAL INVERTIDO
// ========================================

function calcularCapitalInvertido() {

    return inversiones.reduce((total, inversion) => {

        return total +
            inversion.cantidad * inversion.costoPromedio;

    }, 0);

}


// ========================================
// 40. CALCULAR VALOR DE CARTERA
// ========================================

function calcularValorCartera() {

    return inversiones.reduce((total, inversion) => {

        return total +
            inversion.cantidad * inversion.precio;

    }, 0);

}


// ========================================
// 41. CALCULAR RENDIMIENTO ESTIMADO
// ========================================

function calcularRendimientoInversiones() {

    return inversiones.reduce((total, inversion) => {

        if (inversion.cantidad <= 0) return total;

        return total +
            (
                inversion.precio *
                inversion.porcentaje *
                inversion.cantidad *
                multiplicadorBolsa /
                inversion.intervalo
            );

    }, 0);

}


// ========================================
// 42. ACTUALIZAR RESUMEN DEL MERCADO
// ========================================

function actualizarResumenMercado() {

    const dineroHTML =
        document.getElementById("mercado-dinero");

    const capitalHTML =
        document.getElementById("mercado-capital");

    const gananciasHTML =
        document.getElementById("mercado-ganancias");

    const rendimientoHTML =
        document.getElementById("mercado-rendimiento");

    if (dineroHTML) {
        dineroHTML.textContent = formatoDinero(dinero);
    }

    if (capitalHTML) {
        capitalHTML.textContent =
            formatoDinero(calcularValorCartera());
    }

    if (gananciasHTML) {

        const resultadoTotal =
            gananciasInversiones + gananciasRealizadas;

        gananciasHTML.textContent =
            formatoDineroDetallado(resultadoTotal);

        gananciasHTML.style.color =
            resultadoTotal >= 0 ? "#4ade80" : "#f87171";

    }

    if (rendimientoHTML) {

        rendimientoHTML.textContent =
            formatoDineroDetallado(
                calcularRendimientoInversiones()
            ) + "/s";

    }

}


// ========================================
// 43. TABLA DE COTIZACIONES
// ========================================

function actualizarTablaMercado() {

    const tabla =
        document.getElementById("tabla-cotizaciones");

    if (!tabla) return;

    tabla.innerHTML = "";

    inversiones.forEach((inversion, indice) => {

        const fila = document.createElement("tr");

        const bloqueada = nivel < inversion.nivel;

        let claseVariacion = "variacion-neutra";

        if (inversion.variacion > 0) {
            claseVariacion = "variacion-positiva";
        }

        if (inversion.variacion < 0) {
            claseVariacion = "variacion-negativa";
        }

        fila.innerHTML = `

            <td>
                ${inversion.nombre}
                ${bloqueada ? " 🔒" : ""}
            </td>

            <td>
                ${formatoDineroDetallado(inversion.precio)}
            </td>

            <td class="${claseVariacion}">
                ${formatoPorcentaje(inversion.variacion)}
            </td>

            <td>
                ${inversion.cantidad}
            </td>

            <td>

                <button
                    class="boton-comprar-mercado"
                    ${bloqueada || dinero < inversion.precio ? "disabled" : ""}
                >
                    ${bloqueada ? "BLOQUEADO" : "COMPRAR"}
                </button>

            </td>

        `;

        fila.querySelector(".boton-comprar-mercado")
            .addEventListener("click", () => {

                comprarInversion(indice);

            });

        tabla.appendChild(fila);

    });

}


// ========================================
// 44. ACTUALIZAR CARTERA
// ========================================

function actualizarCartera() {

    const cartera =
        document.getElementById("cartera-inversiones");

    if (!cartera) return;

    cartera.innerHTML = "";

    let cantidadActivos = 0;

    inversiones.forEach((inversion, indice) => {

        if (inversion.cantidad <= 0) return;

        cantidadActivos++;

        const valorActual =
            inversion.cantidad * inversion.precio;

        const capitalInvertido =
            inversion.cantidad * inversion.costoPromedio;

        const resultado =
            valorActual - capitalInvertido;

        const tarjeta = document.createElement("div");

        tarjeta.className = "tarjeta-cartera";

        tarjeta.innerHTML = `

            <h3>${inversion.nombre}</h3>

            <p>
                Unidades:
                <strong>${inversion.cantidad}</strong>
            </p>

            <p>
                Precio promedio:
                <strong>
                    ${formatoDineroDetallado(inversion.costoPromedio)}
                </strong>
            </p>

            <p>
                Valor actual:
                <strong>
                    ${formatoDineroDetallado(valorActual)}
                </strong>
            </p>

            <p>
                Resultado:
                <strong style="color:${resultado >= 0 ? "#4ade80" : "#f87171"}">
                    ${formatoDineroDetallado(resultado)}
                </strong>
            </p>

            <p>
                Próximo rendimiento:
                ${Math.max(
                    0,
                    inversion.intervalo - inversion.tiempo
                )} segundos
            </p>

            <button class="boton-vender">
                VENDER UNA UNIDAD
            </button>

        `;

        tarjeta.querySelector(".boton-vender")
            .addEventListener("click", () => {

                venderInversion(indice);

            });

        cartera.appendChild(tarjeta);

    });

    if (cantidadActivos === 0) {

        cartera.innerHTML = `

            <div class="cartera-vacia">

                <h3>📭 Tu cartera está vacía</h3>

                <p>
                    Todavía no adquiriste activos financieros.
                </p>

                <p>
                    Explorá el mercado y realizá tu primera inversión.
                </p>

            </div>

        `;

    }

}


// ========================================
// 45. GRÁFICO DE COTIZACIONES
// ========================================

function dibujarGraficoMercado() {

    const canvas =
        document.getElementById("grafico-mercado");

    if (!canvas) return;

    const selector =
        document.getElementById("selector-grafico");

    if (!selector) return;

    const indice = Number(selector.value);

    const inversion = inversiones[indice];

    if (!inversion) return;

    const contexto = canvas.getContext("2d");

    const ancho = canvas.clientWidth;
    const alto = canvas.clientHeight;

    if (ancho <= 0 || alto <= 0) return;

    const escala = window.devicePixelRatio || 1;

    canvas.width = ancho * escala;
    canvas.height = alto * escala;

    contexto.setTransform(escala, 0, 0, escala, 0, 0);

    contexto.clearRect(0, 0, ancho, alto);

    const historial = inversion.historial;

    if (historial.length < 2) return;

    const minimo = Math.min(...historial) * 0.995;
    const maximo = Math.max(...historial) * 1.005;

    const rango = Math.max(1, maximo - minimo);

    const margen = 25;

    const anchoGrafico = ancho - margen * 2;
    const altoGrafico = alto - margen * 2;

    contexto.strokeStyle = "#374151";
    contexto.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {

        const y =
            margen + (altoGrafico / 4) * i;

        contexto.beginPath();

        contexto.moveTo(margen, y);

        contexto.lineTo(ancho - margen, y);

        contexto.stroke();

    }

    contexto.beginPath();

    historial.forEach((precio, indice) => {

        const x =
            margen +
            (indice / (historial.length - 1)) *
            anchoGrafico;

        const y =
            margen +
            (
                (maximo - precio) / rango
            ) *
            altoGrafico;

        if (indice === 0) {
            contexto.moveTo(x, y);
        } else {
            contexto.lineTo(x, y);
        }

    });

    contexto.strokeStyle =
        inversion.variacion >= 0
            ? "#4ade80"
            : "#f87171";

    contexto.lineWidth = 2.5;

    contexto.stroke();

    contexto.fillStyle = "#f5c76b";

    contexto.font = "bold 13px Arial";

    contexto.fillText(
        formatoDinero(inversion.precio),
        margen,
        17
    );

}


// ========================================
// 46. ACTUALIZAR TODO EL MERCADO
// ========================================

function actualizarTodoMercado() {

    actualizarResumenMercado();

    actualizarTablaMercado();

    actualizarCartera();

    dibujarGraficoMercado();

    actualizarEstadisticas();

    actualizarRenacimiento();

    actualizarProgresion();

}


// ========================================
// 47. GUARDAR INVERSIONES
// ========================================

function guardarInversiones() {

    const datos = {

        inversiones: inversiones.map(inversion => ({

            precio: inversion.precio,

            cantidad: inversion.cantidad,

            costoPromedio: inversion.costoPromedio,

            tiempo: inversion.tiempo,

            historial: inversion.historial,

            variacion: inversion.variacion

        })),

        gananciasInversiones,

        gananciasRealizadas,

        operacionesMercado

    };

    localStorage.setItem(
        "imperioInversiones",
        JSON.stringify(datos)
    );

}


// ========================================
// 48. CARGAR INVERSIONES
// ========================================

function cargarInversiones() {

    const guardado =
        localStorage.getItem("imperioInversiones");

    if (!guardado) return;

    try {

        const datos = JSON.parse(guardado);

        const datosInversiones = Array.isArray(datos)
            ? datos
            : datos.inversiones;

        if (!Array.isArray(datosInversiones)) return;

        inversiones.forEach((inversion, indice) => {

            const guardadoInversion =
                datosInversiones[indice];

            if (!guardadoInversion) return;

            inversion.cantidad =
                guardadoInversion.cantidad || 0;

            inversion.precio =
                guardadoInversion.precio ?? inversion.precioBase;

            inversion.costoPromedio =
                guardadoInversion.costoPromedio ?? inversion.precio;

            inversion.tiempo =
                guardadoInversion.tiempo || 0;

            inversion.historial =
                Array.isArray(guardadoInversion.historial) &&
                guardadoInversion.historial.length > 0
                    ? guardadoInversion.historial
                    : [inversion.precio];

            inversion.variacion =
                guardadoInversion.variacion || 0;

        });

        if (!Array.isArray(datos)) {

            gananciasInversiones =
                datos.gananciasInversiones || 0;

            gananciasRealizadas =
                datos.gananciasRealizadas || 0;

            operacionesMercado =
                datos.operacionesMercado || 0;

        }

    } catch (error) {

        console.error(
            "Error al cargar el mercado:",
            error
        );

    }

}


// ========================================
// 49. SELECTOR DEL GRÁFICO
// ========================================

const selectorGrafico =
    document.getElementById("selector-grafico");

if (selectorGrafico) {

    selectorGrafico.addEventListener("change", () => {

        dibujarGraficoMercado();

    });

}


// ========================================
// 50. ACTUALIZAR GRÁFICO AL CAMBIAR TAMAÑO
// ========================================

window.addEventListener("resize", () => {

    dibujarGraficoMercado();

});


// ========================================
// 51. SISTEMA DE PATRIMONIO, LUJO Y SUBASTAS
// ========================================

function comprarBienPatrimonio(id) {
    const item = CATALOGO_LUJO.find(x => x.id === id);
    if (!item) return;

    if (dinero < item.precioBase) {
        mostrarToast("❌ No tenés suficiente capital para adquirir este bien.", "error");
        return;
    }

    dinero -= item.precioBase;

    const nuevoBien = {
        uid: Date.now() + Math.floor(Math.random() * 10000),
        ...item,
        precioCompra: item.precioBase,
        valorActual: Math.round(item.precioBase * 0.85),
        ciclos: 0,
        restaurado: false
    };

    inventarioPatrimonio.push(nuevoBien);
    prestigio += item.prestigio;

    ganarExperiencia(experienciaPorCompra(item.precioBase, 0.35));
    calcularMultiplicadorGeneral();
    calcularIngresos();
    actualizarInterfazDinero();
    actualizarPatrimonio();
    actualizarProgresion();
    guardarPartida();

    mostrarToast(`✅ Adquiriste ${item.nombre} (+${item.prestigio} Prestigio)`, "exito");
}

function restaurarBienPatrimonio(uid) {
    const bien = inventarioPatrimonio.find(x => x.uid === uid);
    if (!bien || bien.restaurado) return;

    if (dinero < bien.costoRestauracion) {
        mostrarToast("❌ Capital insuficiente para restaurar este bien.", "error");
        return;
    }

    dinero -= bien.costoRestauracion;
    bien.restaurado = true;
    bien.valorActual = Math.round(bien.valorActual * bien.multRestaurado);

    const bonoPrestigio = Math.round(bien.prestigio * 0.5);
    prestigio += bonoPrestigio;

    ganarExperiencia(experienciaPorCompra(bien.costoRestauracion, 0.4));
    calcularMultiplicadorGeneral();
    calcularIngresos();
    actualizarInterfazDinero();
    actualizarPatrimonio();
    actualizarProgresion();
    guardarPartida();

    mostrarToast(`✨ ¡${bien.nombre} restaurado! Tasación: ${formatoDinero(bien.valorActual)} (+${bonoPrestigio} Prestigio)`, "exito");
}

function prepararSubasta(uid) {
    if (subastaActiva) {
        mostrarToast("⚠️ Ya hay una subasta en vivo en curso.", "error");
        return;
    }

    const index = inventarioPatrimonio.findIndex(x => x.uid === uid);
    if (index === -1) return;

    const bien = inventarioPatrimonio[index];
    const multMercado = tendenciaMercadoLujo[bien.tipo] || 1.0;

    const reservaSugerida = Math.round(bien.valorActual * 0.9);
    const entrada = prompt(
        `Vas a subastar: ${bien.nombre}\n` +
        `Tasación actual: ${formatoDinero(bien.valorActual)} (Tendencia mercado: ${multMercado.toFixed(2)}x)\n\n` +
        `Ingresá el PRECIO MÍNIMO DE RESERVA (si no se alcanza, vuelve a tu colección con 3% de multa):`,
        reservaSugerida
    );

    if (entrada === null) return;
    const precioReserva = Math.max(0, parseInt(entrada, 10) || 0);

    inventarioPatrimonio.splice(index, 1);

    const techoPostores = Math.round(bien.valorActual * multMercado * (0.95 + Math.random() * 0.45));

    subastaActiva = {
        bien,
        ofertaActual: Math.round(bien.valorActual * 0.65),
        precioReserva,
        techoPostores,
        tiempo: 15,
        postor: "Precio Base",
        impulsada: false
    };

    actualizarPatrimonio();
    actualizarUISubasta();

    intervaloSubastaID = setInterval(() => {
        if (!subastaActiva) {
            clearInterval(intervaloSubastaID);
            return;
        }

        subastaActiva.tiempo -= 1;

        if (subastaActiva.ofertaActual < subastaActiva.techoPostores && Math.random() > 0.3) {
            const salto = Math.max(500, Math.round(subastaActiva.bien.valorActual * (0.04 + Math.random() * 0.07)));
            subastaActiva.ofertaActual += salto;
            subastaActiva.postor = elegirNombreMagnate();

            if (subastaActiva.tiempo <= 3) subastaActiva.tiempo += 2;
        }

        actualizarUISubasta();

        if (subastaActiva.tiempo <= 0) {
            clearInterval(intervaloSubastaID);
            cerrarSubasta();
        }
    }, 1000);
}

function impulsarSubastaPrestigio() {
    if (!subastaActiva) return;

    if (subastaActiva.impulsada) {
        mostrarToast("⚠️ Ya impulsaste esta subasta.", "error");
        return;
    }

    if (prestigio < 10) {
        mostrarToast("❌ Necesitás al menos 10 puntos de Prestigio.", "error");
        return;
    }

    prestigio -= 10;
    subastaActiva.impulsada = true;
    subastaActiva.techoPostores = Math.round(subastaActiva.techoPostores * 1.28);
    subastaActiva.tiempo += 3;

    calcularMultiplicadorGeneral();
    calcularIngresos();
    actualizarInterfazDinero();
    actualizarUISubasta();
    actualizarPatrimonio();

    mostrarToast("✨ ¡Tu prestigio atrajo postores millonarios a la sala!", "exito");
}

function cerrarSubasta() {
    if (!subastaActiva) return;

    const sub = subastaActiva;
    const comision = 0.07;

    if (sub.ofertaActual >= sub.precioReserva) {
        const neto = Math.round(sub.ofertaActual * (1 - comision));
        dinero += neto;
        dineroAcumulado += neto;

        const gananciaReal = neto - sub.bien.precioCompra;
        const signo = gananciaReal >= 0 ? "+" : "";

        mostrarToast(
            `🔨 ¡VENDIDO a ${sub.postor} por ${formatoDinero(neto)}! (Balance: ${signo}${formatoDinero(gananciaReal)})`,
            "exito"
        );
    } else {
        const multa = Math.round(sub.bien.valorActual * 0.03);
        dinero = Math.max(0, dinero - multa);
        inventarioPatrimonio.push(sub.bien);

        mostrarToast(
            `📉 Subasta desierta: no alcanzó tu reserva. Multa pagada: ${formatoDinero(multa)}`,
            "error"
        );
    }

    subastaActiva = null;
    actualizarInterfazDinero();
    actualizarPatrimonio();
    guardarPartida();
}

function elegirNombreMagnate() {
    const postores = [
        "Fondo Soberano Apex",
        "Coleccionista de Mónaco",
        "Magnate de Silicon Valley",
        "Consorcio Suizo",
        "Jeque Al-Mansoor",
        "Galería Privada Milán"
    ];
    return postores[Math.floor(Math.random() * postores.length)];
}

function ejecutarCicloPatrimonio() {
    let costoMantenimiento = 0;

    inventarioPatrimonio.forEach(bien => {
        costoMantenimiento += bien.mantenimiento;
        bien.ciclos += 1;
        bien.valorActual = Math.round(bien.valorActual * (1 + bien.apreciacion));
    });

    if (costoMantenimiento > 0) {
        dinero = Math.max(0, dinero - costoMantenimiento);
        actualizarInterfazDinero();
    }

    if (Math.random() < 0.25) {
        tendenciaMercadoLujo.auto = Number((0.85 + Math.random() * 0.5).toFixed(2));
        tendenciaMercadoLujo.propiedad = Number((0.85 + Math.random() * 0.5).toFixed(2));
        tendenciaMercadoLujo.especial = Number((0.9 + Math.random() * 0.55).toFixed(2));
    }

    const secPatrimonio = document.getElementById("seccion-patrimonio");
    if (secPatrimonio && !secPatrimonio.hidden) {
        actualizarPatrimonio();
    }
}

function actualizarUISubasta() {
    const panel = document.getElementById("panel-subasta-activa");
    if (!panel) return;

    if (!subastaActiva) {
        panel.hidden = true;
        return;
    }

    panel.hidden = false;
    document.getElementById("subasta-nombre").textContent = `${subastaActiva.bien.icono} ${subastaActiva.bien.nombre}`;
    document.getElementById("subasta-tiempo").textContent = `${subastaActiva.tiempo}s`;
    document.getElementById("subasta-oferta").textContent = formatoDinero(subastaActiva.ofertaActual);
    document.getElementById("subasta-postor").textContent = subastaActiva.postor;
    document.getElementById("subasta-reserva").textContent = formatoDinero(subastaActiva.precioReserva);
}

function actualizarPatrimonio() {
    const valorTotal = inventarioPatrimonio.reduce((acc, b) => acc + b.valorActual, 0);
    const mantTotal = inventarioPatrimonio.reduce((acc, b) => acc + b.mantenimiento, 0);

    const elValorTotal = document.getElementById("valor-patrimonio-total");
    if (elValorTotal) elValorTotal.textContent = formatoDinero(valorTotal);

    const elPrestigioPanel = document.getElementById("prestigio-panel");
    if (elPrestigioPanel) elPrestigioPanel.textContent = `${prestigio.toLocaleString("es-AR")} pts`;

    const elMant = document.getElementById("mantenimiento-patrimonio");
    if (elMant) elMant.textContent = `${formatoDinero(mantTotal)}/10s`;

    const elTend = document.getElementById("tendencia-lujo-resumen");
    if (elTend) {
        elTend.textContent = `${tendenciaMercadoLujo.auto}x / ${tendenciaMercadoLujo.propiedad}x`;
    }

    const contCatalogo = document.getElementById("lista-catalogo-lujo");
    if (contCatalogo) {
        const filtrados = CATALOGO_LUJO.filter(item =>
            filtroPatrimonioActual === "todos" || item.tipo === filtroPatrimonioActual
        );

        contCatalogo.innerHTML = filtrados.map(item => `
            <div class="tarjeta-negocio tarjeta-lujo">
                <div class="lujo-cabecera">
                    <h3>${item.icono} ${item.nombre}</h3>
                    <span class="badge-rareza badge-${item.rareza.toLowerCase().replace(/\s+/g, "-")}">${item.rareza}</span>
                </div>
                <p>📈 Apreciación: <strong>+${(item.apreciacion * 100).toFixed(1)}%</strong> cada 10s</p>
                <p>✨ Prestigio: <strong>+${item.prestigio} pts</strong> | 🔧 Mant.: ${formatoDinero(item.mantenimiento)}/10s</p>
                <button type="button" ${dinero < item.precioBase ? "disabled" : ""} onclick="comprarBienPatrimonio('${item.id}')">
                    💳 Comprar por ${formatoDinero(item.precioBase)}
                </button>
            </div>
        `).join("");
    }

    const contInventario = document.getElementById("lista-inventario-lujo");
    if (contInventario) {
        if (inventarioPatrimonio.length === 0) {
            contInventario.innerHTML = `<p style="opacity: 0.7;">Todavía no compraste vehículos ni propiedades de lujo.</p>`;
        } else {
            contInventario.innerHTML = inventarioPatrimonio.map(bien => {
                const diferencia = bien.valorActual - bien.precioCompra;
                const colorDif = diferencia >= 0 ? "#4ade80" : "#f87171";
                const signoDif = diferencia >= 0 ? "+" : "";

                return `
                    <div class="tarjeta-negocio tarjeta-lujo">
                        <div class="lujo-cabecera">
                            <h3>${bien.icono} ${bien.nombre} ${bien.restaurado ? "⭐" : ""}</h3>
                            <span class="badge-rareza">${bien.restaurado ? "Restaurado" : "Original"}</span>
                        </div>
                        <p>Pagado: ${formatoDinero(bien.precioCompra)} | Retenido: ${bien.ciclos * 10}s</p>
                        <p>Tasación actual: <strong>${formatoDinero(bien.valorActual)}</strong> 
                           <span style="color:${colorDif}; font-size:0.9em;">(${signoDif}${formatoDinero(diferencia)})</span>
                        </p>
                        <div class="acciones-inventario-lujo">
                            ${!bien.restaurado ? `
                                <button type="button" class="btn-restaurar" ${dinero < bien.costoRestauracion ? "disabled" : ""} onclick="restaurarBienPatrimonio(${bien.uid})">
                                    🛠️ Restaurar (${formatoDinero(bien.costoRestauracion)})
                                </button>
                            ` : `<button type="button" disabled>✅ Pieza de Colección</button>`}
                            <button type="button" class="btn-subastar" onclick="prepararSubasta(${bien.uid})">
                                🔨 Subastar
                            </button>
                        </div>
                    </div>
                `;
            }).join("");
        }
    }
}

document.querySelectorAll(".boton-filtro-lujo").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".boton-filtro-lujo").forEach(b => b.classList.remove("activo"));
        btn.classList.add("activo");
        filtroPatrimonioActual = btn.dataset.filtro;
        actualizarPatrimonio();
    });
});


// ========================================
// 52. INICIAR JUEGO
// ========================================

function iniciarJuego() {

    cargarPartida();

    cargarInversiones();

    calcularMultiplicadorGeneral();

    calcularIngresos();

    actualizarNegocios();

    actualizarPersonal();

    actualizarNivel();

    actualizarEstadisticas();

    actualizarFinanzas();

    actualizarMejorasGenerales();

    actualizarRenacimiento();

    actualizarProgresion();

    actualizarTodoMercado();

    actualizarPatrimonio();

    console.log("Imperio Económico iniciado correctamente.");

}

iniciarJuego();


// ========================================
// 53. GENERAR INGRESOS AUTOMÁTICOS
// ========================================

setInterval(() => {

    if (ingresosPorSegundo > 0) {

        dinero += ingresosPorSegundo;

        dineroAcumulado += ingresosPorSegundo;

    }
    procesarCuotasPrestamos();

    actualizarEstadisticas();

    actualizarFinanzas();

    actualizarRenacimiento();

    actualizarProgresion();

    const secMejoras = document.getElementById("seccion-mejoras");
    if (secMejoras && !secMejoras.hidden) {
        actualizarMejorasGenerales();
    }

}, 1000);


// ========================================
// 54. GUARDADO AUTOMÁTICO
// ========================================

setInterval(() => {

    guardarPartida();

    guardarInversiones();

}, 5000);


// ========================================
// 55. TEMPORIZADORES DEL MERCADO Y PATRIMONIO
// ========================================

setInterval(() => {

    procesarInversiones();

}, 1000);


setInterval(() => {

    actualizarCotizaciones();
    ejecutarCicloPatrimonio();

}, 10000);


// ========================================
// 56. MENÚ DE INICIO
// ========================================

function iniciarMenuInicio() {

    const pantallaInicio = document.getElementById("pantalla-inicio");
    const btnContinuar = document.getElementById("btn-continuar");
    const btnNuevaPartida = document.getElementById("btn-nueva-partida");
    const btnComoJugar = document.getElementById("btn-como-jugar");
    const modalInstrucciones = document.getElementById("modal-instrucciones");
    const btnCerrarInstrucciones = document.getElementById("btn-cerrar-instrucciones");
    const btnVolverInicio = document.getElementById("btn-volver-inicio");
    const resumenGuardado = document.getElementById("resumen-partida-guardada");
    const infoGuardado = document.getElementById("info-partida-guardada");

    if (!pantallaInicio) return;

    function actualizarVistaMenuInicio() {
        const hayGuardado = Boolean(localStorage.getItem("imperioEconomico"));

        if (hayGuardado) {
            if (btnContinuar) btnContinuar.hidden = false;
            if (resumenGuardado) resumenGuardado.hidden = false;
            if (infoGuardado) {
                infoGuardado.textContent =
                    "Nivel " + nivel + " • Capital: " + formatoDinero(dinero);
            }
        } else {
            if (btnContinuar) btnContinuar.hidden = true;
            if (resumenGuardado) resumenGuardado.hidden = true;
        }
    }

    actualizarVistaMenuInicio();

    if (btnContinuar) {
        btnContinuar.addEventListener("click", () => {
            pantallaInicio.hidden = true;
            dibujarGraficoMercado();
        });
    }

    if (btnNuevaPartida) {
        btnNuevaPartida.addEventListener("click", () => {
            const hayGuardado = Boolean(localStorage.getItem("imperioEconomico"));

            if (hayGuardado) {
                const confirmar = confirm(
                    "¿Estás seguro de empezar una nueva partida?\n\n" +
                    "Se borrará todo tu progreso actual (dinero, empresas, niveles, patrimonio y renacimientos)."
                );
                if (!confirmar) return;
            }

            localStorage.removeItem("imperioEconomico");
            localStorage.removeItem("imperioInversiones");

            dinero = 100;
            dineroAcumulado = 100;
            nivel = 1;
            experiencia = 0;
            experienciaNecesaria = 100;
            renacimientos = 0;
            multiplicadorRenacimiento = 1;
            etapaActual = 1;
            logrosReclamados = [];
            prestamosActivos = [];
            escudosFiscales.forEach(e => { e.comprado = false; });
            prestigio = 0;
            inventarioPatrimonio = [];
            gananciasInversiones = 0;
            gananciasRealizadas = 0;
            operacionesMercado = 0;

            negocios.forEach(negocio => {
                negocio.precio = negocio.precioInicial;
                negocio.cantidad = 0;
                negocio.multiplicador = 1;
                negocio.mejoraComprada = false;
                negocio.empleados = [0, 0, 0, 0];
                negocio.gerentes = [false, false, false];
            });

            mejorasGenerales.forEach(mejora => {
                mejora.comprada = false;
            });

            inversiones.forEach(inv => {
                inv.precio = inv.precioBase;
                inv.cantidad = 0;
                inv.costoPromedio = 0;
                inv.tiempo = 0;
                inv.historial = [inv.precioBase];
                inv.variacion = 0;
            });

            calcularMultiplicadorGeneral();
            calcularIngresos();
            actualizarNegocios();
            actualizarPersonal();
            actualizarNivel();
            actualizarEstadisticas();
            actualizarFinanzas();
            actualizarMejorasGenerales();
            actualizarRenacimiento();
            actualizarProgresion();
            actualizarTodoMercado();
            actualizarPatrimonio();

            guardarPartida();
            guardarInversiones();

            pantallaInicio.hidden = true;
        });
    }

    if (btnComoJugar && modalInstrucciones) {
        btnComoJugar.addEventListener("click", () => {
            modalInstrucciones.hidden = false;
        });
    }

    if (btnCerrarInstrucciones && modalInstrucciones) {
        btnCerrarInstrucciones.addEventListener("click", () => {
            modalInstrucciones.hidden = true;
        });
    }

    if (btnVolverInicio) {
        btnVolverInicio.addEventListener("click", () => {
            guardarPartida();
            guardarInversiones();
            actualizarVistaMenuInicio();
            pantallaInicio.hidden = false;
        });
    }

}

iniciarMenuInicio();


// ========================================
// GUARDAR AL SALIR DEL JUEGO
// ========================================

window.addEventListener("beforeunload", () => {

    guardarPartida();
    guardarInversiones();

});