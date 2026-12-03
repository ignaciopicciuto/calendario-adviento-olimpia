/* ==========================================================================
   MÓDULO DE PATRIMONIO, AUTOS, MANSIONES Y SUBASTAS - IMPERIO ECONÓMICO
   ========================================================================== */

const CATALOGO_LUJO = [
    {
        id: 'deportivo_urbano',
        nombre: 'Coupé Deportivo GT',
        icono: '🚗',
        tipo: 'auto',
        rareza: 'Estándar',
        precioBase: 25000,
        mantenimiento: 120,
        apreciacion: 0.015, // +1.5% cada 10s
        costoRestauracion: 8000,
        multRestaurado: 1.35,
        prestigio: 5
    },
    {
        id: 'departamento_centro',
        nombre: 'Penthouse Céntrico',
        icono: '🏙️',
        tipo: 'propiedad',
        rareza: 'Estándar',
        precioBase: 120000,
        mantenimiento: 450,
        apreciacion: 0.02,
        costoRestauracion: 35000,
        multRestaurado: 1.4,
        prestigio: 18
    },
    {
        id: 'clasico_67',
        nombre: 'Mustang Fastback 1967',
        icono: '🏎️',
        tipo: 'auto',
        rareza: 'Clásico',
        precioBase: 350000,
        mantenimiento: 1200,
        apreciacion: 0.035,
        costoRestauracion: 110000,
        multRestaurado: 1.65,
        prestigio: 45
    },
    {
        id: 'mansion_bosque',
        nombre: 'Mansión del Lago',
        icono: '🏡',
        tipo: 'propiedad',
        rareza: 'Clásico',
        precioBase: 1500000,
        mantenimiento: 5500,
        apreciacion: 0.03,
        costoRestauracion: 450000,
        multRestaurado: 1.55,
        prestigio: 140
    },
    {
        id: 'hypercar_edicion',
        nombre: 'Hypercar V12 Prototipo',
        icono: '🏁',
        tipo: 'auto',
        rareza: 'Edición Limitada',
        precioBase: 4800000,
        mantenimiento: 18000,
        apreciacion: 0.048,
        costoRestauracion: 1400000,
        multRestaurado: 1.75,
        prestigio: 350
    },
    {
        id: 'yate_lujo',
        nombre: 'Megayate Oceánico 70m',
        icono: '🛥️',
        tipo: 'especial',
        rareza: 'Edición Limitada',
        precioBase: 15000000,
        mantenimiento: 52000,
        apreciacion: 0.04,
        costoRestauracion: 4000000,
        multRestaurado: 1.6,
        prestigio: 900
    },
    {
        id: 'mansion_costa',
        nombre: 'Villa Privada en Mónaco',
        icono: '🏰',
        tipo: 'propiedad',
        rareza: 'Histórica',
        precioBase: 45000000,
        mantenimiento: 140000,
        apreciacion: 0.055,
        costoRestauracion: 12000000,
        multRestaurado: 1.85,
        prestigio: 2500
    },
    {
        id: 'jet_privado',
        nombre: 'Jet Privado Intercontinental',
        icono: '🛩️',
        tipo: 'especial',
        rareza: 'Histórica',
        precioBase: 90000000,
        mantenimiento: 280000,
        apreciacion: 0.05,
        costoRestauracion: 25000000,
        multRestaurado: 1.8,
        prestigio: 5000
    }
];

let patrimonioState = {
    inventario: [],
    prestigio: 0,
    filtroActual: 'todos',
    tendencia: {
        auto: 1.0,
        propiedad: 1.0,
        especial: 1.0
    },
    subastaActiva: null
};

let intervaloSubastaID = null;

// --- Puente seguro con el dinero de script.js ---
function obtenerDineroActual() {
    if (typeof dinero !== 'undefined' && typeof dinero === 'number') return dinero;
    if (typeof gameState !== 'undefined' && typeof gameState.dinero === 'number') return gameState.dinero;
    const el = document.getElementById('dinero');
    if (!el) return 0;
    const limpio = el.textContent.replace(/[^0-9.-]+/g, '');
    return parseFloat(limpio) || 0;
}

function modificarDineroActual(delta) {
    if (typeof dinero !== 'undefined' && typeof dinero === 'number') {
        dinero += delta;
        if (typeof actualizarUI === 'function') actualizarUI();
    } else if (typeof gameState !== 'undefined' && typeof gameState.dinero === 'number') {
        gameState.dinero += delta;
        if (typeof actualizarUI === 'function') actualizarUI();
    }
    // Actualizamos el texto visual inmediatamente por si acaso
    const el = document.getElementById('dinero');
    if (el) {
        const nuevo = Math.max(0, obtenerDineroActual());
        el.textContent = '$' + Math.floor(nuevo).toLocaleString('es-AR');
    }
}

function formatearMoneda(valor) {
    return '$' + Math.floor(valor).toLocaleString('es-AR');
}

// --- Notificaciones flotantes ---
function mostrarToastPatrimonio(mensaje, tipo = 'info') {
    const contenedor = document.getElementById('notificaciones-toast');
    if (!contenedor) return;

    const toast = document.createElement('div');
    toast.className = `toast-item toast-${tipo}`;
    toast.textContent = mensaje;
    contenedor.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// --- Guardado y Carga ---
function guardarPatrimonio() {
    const datos = {
        inventario: patrimonioState.inventario,
        prestigio: patrimonioState.prestigio
    };
    localStorage.setItem('imperio_patrimonio_v1', JSON.stringify(datos));
}

function cargarPatrimonio() {
    const raw = localStorage.getItem('imperio_patrimonio_v1');
    if (!raw) return;
    try {
        const datos = JSON.parse(raw);
        patrimonioState.inventario = datos.inventario || [];
        patrimonioState.prestigio = datos.prestigio || 0;
    } catch (e) {
        console.warn('No se pudo cargar patrimonio guardado', e);
    }
}

// --- Acciones del Jugador ---
function comprarBienPatrimonio(id) {
    const item = CATALOGO_LUJO.find(x => x.id === id);
    if (!item) return;

    const saldo = obtenerDineroActual();
    if (saldo < item.precioBase) {
        mostrarToastPatrimonio('❌ No tenés suficiente dinero para esta compra.', 'error');
        return;
    }

    modificarDineroActual(-item.precioBase);

    const nuevoBien = {
        uid: Date.now() + Math.floor(Math.random() * 10000),
        ...item,
        precioCompra: item.precioBase,
        valorActual: Math.round(item.precioBase * 0.85), // Depreciación inicial al salir de agencia
        ciclos: 0,
        restaurado: false
    };

    patrimonioState.inventario.push(nuevoBien);
    patrimonioState.prestigio += item.prestigio;

    guardarPatrimonio();
    renderizarPatrimonio();
    mostrarToastPatrimonio(`✅ Compraste ${item.nombre} (+${item.prestigio} Prestigio)`, 'exito');
}

function restaurarBienPatrimonio(uid) {
    const bien = patrimonioState.inventario.find(x => x.uid === uid);
    if (!bien || bien.restaurado) return;

    if (obtenerDineroActual() < bien.costoRestauracion) {
        mostrarToastPatrimonio('❌ Capital insuficiente para restaurar.', 'error');
        return;
    }

    modificarDineroActual(-bien.costoRestauracion);
    bien.restaurado = true;
    bien.valorActual = Math.round(bien.valorActual * bien.multRestaurado);
    const bonoPrestigio = Math.round(bien.prestigio * 0.5);
    patrimonioState.prestigio += bonoPrestigio;

    guardarPatrimonio();
    renderizarPatrimonio();
    mostrarToastPatrimonio(`✨ ¡${bien.nombre} restaurado! Su valor subió a ${formatearMoneda(bien.valorActual)}`, 'exito');
}

// --- Sistema de Subastas ---
function prepararSubasta(uid) {
    if (patrimonioState.subastaActiva) {
        mostrarToastPatrimonio('⚠️ Ya hay una subasta en curso. Esperá a que termine.', 'error');
        return;
    }

    const index = patrimonioState.inventario.findIndex(x => x.uid === uid);
    if (index === -1) return;

    const bien = patrimonioState.inventario[index];
    const multMercado = patrimonioState.tendencia[bien.tipo] || 1.0;

    // Preguntamos precio de reserva sugerido al 90% del valor actual
    const reservaSugerida = Math.round(bien.valorActual * 0.9);
    const entrada = prompt(
        `Vas a subastar: ${bien.nombre}\n` +
        `Tasación actual: ${formatearMoneda(bien.valorActual)} (Mercado: ${multMercado.toFixed(2)}x)\n\n` +
        `Ingresá el PRECIO MÍNIMO DE RESERVA (si no se alcanza, el bien vuelve a tu garaje con 3% de multa):`,
        reservaSugerida
    );

    if (entrada === null) return; // Canceló
    const precioReserva = Math.max(0, parseInt(entrada, 10) || 0);

    // Sacamos el bien del inventario mientras está en el estrado
    patrimonioState.inventario.splice(index, 1);

    const techoPostores = Math.round(bien.valorActual * multMercado * (0.95 + Math.random() * 0.45));

    patrimonioState.subastaActiva = {
        bien,
        ofertaActual: Math.round(bien.valorActual * 0.65),
        precioReserva,
        techoPostores,
        tiempo: 15,
        postor: 'Precio Base',
        impulsada: false
    };

    renderizarPatrimonio();
    actualizarUISubasta();

    intervaloSubastaID = setInterval(() => {
        const sub = patrimonioState.subastaActiva;
        if (!sub) {
            clearInterval(intervaloSubastaID);
            return;
        }

        sub.tiempo -= 1;

        // Lógica de pujas de magnates NPC
        if (sub.ofertaActual < sub.techoPostores && Math.random() > 0.3) {
            const salto = Math.max(500, Math.round(sub.bien.valorActual * (0.04 + Math.random() * 0.07)));
            sub.ofertaActual += salto;
            sub.postor = elegirNombreMagnate();

            // Si ofertan sobre la hora, se suman 2 segundos de suspenso
            if (sub.tiempo <= 3) sub.tiempo += 2;
        }

        actualizarUISubasta();

        if (sub.tiempo <= 0) {
            clearInterval(intervaloSubastaID);
            cerrarSubasta();
        }
    }, 1000);
}

function impulsarSubastaPrestigio() {
    const sub = patrimonioState.subastaActiva;
    if (!sub) return;

    if (sub.impulsada) {
        mostrarToastPatrimonio('⚠️ Ya impulsaste esta subasta.', 'error');
        return;
    }

    if (patrimonioState.prestigio < 10) {
        mostrarToastPatrimonio('❌ Necesitás al menos 10 puntos de Prestigio.', 'error');
        return;
    }

    patrimonioState.prestigio -= 10;
    sub.impulsada = true;
    sub.techoPostores = Math.round(sub.techoPostores * 1.28);
    sub.tiempo += 3;

    actualizarUISubasta();
    renderizarPatrimonio();
    mostrarToastPatrimonio('✨ ¡Tu prestigio atrajo postores millonarios a la sala!', 'exito');
}

function cerrarSubasta() {
    const sub = patrimonioState.subastaActiva;
    if (!sub) return;

    const comision = 0.07; // 7% comisión casa de subastas

    if (sub.ofertaActual >= sub.precioReserva) {
        const neto = Math.round(sub.ofertaActual * (1 - comision));
        modificarDineroActual(neto);
        const gananciaReal = neto - sub.bien.precioCompra;
        const signo = gananciaReal >= 0 ? '+' : '';
        mostrarToastPatrimonio(
            `🔨 ¡VENDIDO a ${sub.postor} por ${formatearMoneda(neto)}! (Balance: ${signo}${formatearMoneda(gananciaReal)})`,
            'exito'
        );
    } else {
        const multa = Math.round(sub.bien.valorActual * 0.03);
        modificarDineroActual(-multa);
        patrimonioState.inventario.push(sub.bien);
        mostrarToastPatrimonio(
            `📉 Subasta cancelada: no alcanzó tu reserva. Multa pagada: ${formatearMoneda(multa)}`,
            'error'
        );
    }

    patrimonioState.subastaActiva = null;
    guardarPatrimonio();
    renderizarPatrimonio();
}

function elegirNombreMagnate() {
    const postores = [
        'Fondo Soberano Apex',
        'Coleccionista de Mónaco',
        'Magnate de Silicon Valley',
        'Consorcio Suizo',
        'Jeque Al-Mansoor',
        'Galería Privada Milán'
    ];
    return postores[Math.floor(Math.random() * postores.length)];
}

// --- Ciclos de Valorización y Tendencias ---
function ejecutarCicloPatrimonio() {
    let costoMantenimiento = 0;

    patrimonioState.inventario.forEach(bien => {
        costoMantenimiento += bien.mantenimiento;
        bien.ciclos += 1;
        bien.valorActual = Math.round(bien.valorActual * (1 + bien.apreciacion));
    });

    if (costoMantenimiento > 0) {
        modificarDineroActual(-costoMantenimiento);
    }

    // Cada cierto tiempo fluctúa ligeramente la tendencia del mercado de lujo
    if (Math.random() < 0.25) {
        patrimonioState.tendencia.auto = Number((0.85 + Math.random() * 0.5).toFixed(2));
        patrimonioState.tendencia.propiedad = Number((0.85 + Math.random() * 0.5).toFixed(2));
        patrimonioState.tendencia.especial = Number((0.9 + Math.random() * 0.55).toFixed(2));
    }

    guardarPatrimonio();
    renderizarPatrimonio();
}

// --- Renderizado en Pantalla ---
function actualizarUISubasta() {
    const panel = document.getElementById('panel-subasta-activa');
    const sub = patrimonioState.subastaActiva;
    if (!panel) return;

    if (!sub) {
        panel.hidden = true;
        return;
    }

    panel.hidden = false;
    document.getElementById('subasta-nombre').textContent = `${sub.bien.icono} ${sub.bien.nombre}`;
    document.getElementById('subasta-tiempo').textContent = `${sub.tiempo}s`;
    document.getElementById('subasta-oferta').textContent = formatearMoneda(sub.ofertaActual);
    document.getElementById('subasta-postor').textContent = sub.postor;
    document.getElementById('subasta-reserva').textContent = formatearMoneda(sub.precioReserva);
}

function renderizarPatrimonio() {
    // Actualizar contadores superiores y resumen
    const valorTotal = patrimonioState.inventario.reduce((acc, b) => acc + b.valorActual, 0);
    const mantTotal = patrimonioState.inventario.reduce((acc, b) => acc + b.mantenimiento, 0);

    const elPrestigioTop = document.getElementById('prestigio');
    if (elPrestigioTop) elPrestigioTop.textContent = patrimonioState.prestigio.toLocaleString('es-AR');

    const elValorTotal = document.getElementById('valor-patrimonio-total');
    if (elValorTotal) elValorTotal.textContent = formatearMoneda(valorTotal);

    const elPrestigioPanel = document.getElementById('prestigio-panel');
    if (elPrestigioPanel) elPrestigioPanel.textContent = `${patrimonioState.prestigio.toLocaleString('es-AR')} pts`;

    const elMant = document.getElementById('mantenimiento-patrimonio');
    if (elMant) elMant.textContent = `${formatearMoneda(mantTotal)}/10s`;

    const elTend = document.getElementById('tendencia-lujo-resumen');
    if (elTend) {
        elTend.textContent = `${patrimonioState.tendencia.auto}x / ${patrimonioState.tendencia.propiedad}x`;
    }

    // Renderizar catálogo
    const contCatalogo = document.getElementById('lista-catalogo-lujo');
    if (contCatalogo) {
        const filtrados = CATALOGO_LUJO.filter(item =>
            patrimonioState.filtroActual === 'todos' || item.tipo === patrimonioState.filtroActual
        );

        contCatalogo.innerHTML = filtrados.map(item => `
            <div class="tarjeta-negocio tarjeta-lujo">
                <div class="lujo-cabecera">
                    <h3>${item.icono} ${item.nombre}</h3>
                    <span class="badge-rareza badge-${item.rareza.toLowerCase().replace(/\s+/g, '-')}">${item.rareza}</span>
                </div>
                <p>📈 Apreciación: <strong>+${(item.apreciacion * 100).toFixed(1)}%</strong> cada 10s</p>
                <p>✨ Prestigio: <strong>+${item.prestigio} pts</strong> | 🔧 Mant.: ${formatearMoneda(item.mantenimiento)}/10s</p>
                <button type="button" onclick="comprarBienPatrimonio('${item.id}')">
                    💳 Comprar por ${formatearMoneda(item.precioBase)}
                </button>
            </div>
        `).join('');
    }

    // Renderizar inventario del jugador
    const contInventario = document.getElementById('lista-inventario-lujo');
    if (contInventario) {
        if (patrimonioState.inventario.length === 0) {
            contInventario.innerHTML = `<p style="opacity: 0.7;">Todavía no compraste vehículos ni propiedades de lujo.</p>`;
        } else {
            contInventario.innerHTML = patrimonioState.inventario.map(bien => {
                const diferencia = bien.valorActual - bien.precioCompra;
                const colorDif = diferencia >= 0 ? '#10b981' : '#ef4444';
                const signoDif = diferencia >= 0 ? '+' : '';

                return `
                    <div class="tarjeta-negocio tarjeta-lujo">
                        <div class="lujo-cabecera">
                            <h3>${bien.icono} ${bien.nombre} ${bien.restaurado ? '⭐' : ''}</h3>
                            <span class="badge-rareza">${bien.restaurado ? 'Restaurado' : 'Original'}</span>
                        </div>
                        <p>Pagado: ${formatearMoneda(bien.precioCompra)} | Retenido: ${bien.ciclos * 10}s</p>
                        <p>Tasación actual: <strong>${formatearMoneda(bien.valorActual)}</strong> 
                           <span style="color:${colorDif}; font-size:0.9em;">(${signoDif}${formatearMoneda(diferencia)})</span>
                        </p>
                        <div class="acciones-inventario-lujo">
                            ${!bien.restaurado ? `
                                <button type="button" class="btn-restaurar" onclick="restaurarBienPatrimonio(${bien.uid})">
                                    🛠️ Restaurar (${formatearMoneda(bien.costoRestauracion)})
                                </button>
                            ` : `<button type="button" disabled>✅ Pieza de Colección</button>`}
                            <button type="button" class="btn-subastar" onclick="prepararSubasta(${bien.uid})">
                                🔨 Subastar
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
    }
}

// --- Inicialización Blindada ---
function iniciarModuloPatrimonio() {
    cargarPatrimonio();
    renderizarPatrimonio();

    // Conectar filtros de categoría
    document.querySelectorAll('.boton-filtro-lujo').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.boton-filtro-lujo').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            patrimonioState.filtroActual = btn.dataset.filtro;
            renderizarPatrimonio();
        };
    });

    // Forzar apertura de Patrimonio por encima de script.js
    const btnMenuPatrimonio = document.querySelector('.menu-boton[data-seccion="patrimonio"]');
    if (btnMenuPatrimonio) {
        btnMenuPatrimonio.addEventListener('click', () => {
            setTimeout(() => {
                document.querySelectorAll('.menu-boton').forEach(b => b.classList.remove('activo'));
                btnMenuPatrimonio.classList.add('activo');
                document.querySelectorAll('.panel-seccion').forEach(sec => sec.hidden = true);
                const seccion = document.getElementById('seccion-patrimonio');
                if (seccion) {
                    seccion.hidden = false;
                    seccion.style.display = 'block';
                }
                renderizarPatrimonio();
            }, 10);
        });
    }

    // Asegurar que al tocar otros botones del menú, Patrimonio se vuelva a ocultar
    document.querySelectorAll('.menu-boton:not([data-seccion="patrimonio"])').forEach(btn => {
        btn.addEventListener('click', () => {
            const seccion = document.getElementById('seccion-patrimonio');
            if (seccion) {
                seccion.hidden = true;
                seccion.style.display = '';
            }
        });
    });

    // Ciclo de apreciación y mantenimiento cada 10 segundos
    setInterval(ejecutarCicloPatrimonio, 10000);
}

// Ejecutar inmediatamente si el DOM ya cargó, o esperar al evento
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarModuloPatrimonio);
} else {
    iniciarModuloPatrimonio();
}