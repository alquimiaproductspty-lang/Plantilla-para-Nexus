/**
 * ============================================================================
 * TALLERES — CATÁLOGO MULTI-DEMO POR SLUG (?taller=<slug>)
 * ============================================================================
 * Uso en URL:
 *   - https://tu-dominio.vercel.app/                      -> usa TALLERES["demo"]
 *   - https://tu-dominio.vercel.app/?taller=taller-ejemplo-1
 *   - https://tu-dominio.vercel.app/?taller=taller-ejemplo-2
 *
 * Para agregar un nuevo taller en menos de 3 minutos:
 *   1. Duplica el bloque "demo" con una nueva llave en minúsculas y guiones.
 *   2. Edita nombre, ciudadZona, whatsappNumero, links, especialidades y reseñas.
 *   3. Opcional: agrega `heroImageUrl` con la URL de una foto real del taller
 *      (o una ruta local en /public, ej. "/fotos/taller-x.jpg") para mostrarla
 *      oscurecida de fondo en el Hero.
 * ============================================================================
 */
export const TALLERES = {
  demo: {
    nombre: 'Taller Mecánico Especializado',
    ciudadZona: 'Vía España, Ciudad de Panamá',
    direccionDetalle: 'Vía España, diagonal a la estación del Metro, Local 4B',
    whatsappNumero: '50760000000', // Formato internacional sin espacios ni símbolos (+)
    telefonoDisplay: '+507 6000-0000',
    ratingGoogle: '4.8',
    cantidadResenas: '64',
    horario: 'Lun–Sáb: 8:00 AM – 5:30 PM',
    linkWaze: 'https://waze.com/ul?q=Via%20Espana%20Ciudad%20de%20Panama',
    linkGoogleMaps: 'https://maps.google.com/?q=Via+Espana,+Ciudad+de+Panama',
    heroImageUrl: '', // Opcional: URL de foto real del taller para el fondo del Hero
    metodosPago: ['Yappy', 'ACH', 'Tarjeta', 'Efectivo'],
    especialidades: [
      {
        id: 'frenos',
        titulo: 'Frenos',
        descripcion:
          'Cambio de pastillas, rectificación de discos, purga de líquido y revisión del sistema ABS.',
        servicioCotizador: 'Frenos',
        icono: 'frenos',
      },
      {
        id: 'escaneo',
        titulo: 'Escaneo Computarizado',
        descripcion:
          'Diagnóstico OBD-II avanzado para lectura de códigos, sensores y luz de Check Engine.',
        servicioCotizador: 'Escaneo Computarizado',
        icono: 'escaneo',
      },
      {
        id: 'aire',
        titulo: 'Aire Acondicionado',
        descripcion:
          'Detección de fugas, recarga de gas refrigerante, compresores y cambio de filtro de cabina.',
        servicioCotizador: 'Aire Acondicionado Automotriz',
        icono: 'aire',
      },
      {
        id: 'mantenimiento',
        titulo: 'Mantenimiento Preventivo',
        descripcion:
          'Cambio de aceite sintético, filtros, bujías e inspección técnica de puntos críticos.',
        servicioCotizador: 'Mantenimiento Preventivo / Cambio de Aceite',
        icono: 'mantenimiento',
      },
      {
        id: 'suspension',
        titulo: 'Suspensión y Tren Delantero',
        descripcion:
          'Amortiguadores, rótulas, terminales y bujes para eliminar golpes, ruidos y vibraciones.',
        servicioCotizador: 'Suspensión y Tren Delantero',
        icono: 'suspension',
      },
      {
        id: 'transmision',
        titulo: 'Transmisión',
        descripcion:
          'Mantenimiento de cajas automáticas y manuales, cambio de fluido y diagnóstico de fallas.',
        servicioCotizador: 'Transmisión',
        icono: 'transmision',
      },
    ],
    resenasReales: [
      {
        autor: 'Carlos Mendoza',
        estrellas: 5,
        texto:
          'Llevé mi Toyota Hilux por un ruido en los frenos y me pasaron la cotización exacta antes de desarmar. Entregaron el mismo día y sin cargos sorpresa.',
      },
      {
        autor: 'Andrea Castillo',
        estrellas: 5,
        texto:
          'Excelente diagnóstico con el aire acondicionado de mi Hyundai Tucson. Explican todo claro, aceptan Yappy y el carro quedó enfriando al 100%.',
      },
      {
        autor: 'Roberto De León',
        estrellas: 5,
        texto:
          'Taller limpio, serio y puntual. Cotizamos el mantenimiento de mi Kia Picanto por WhatsApp y en pocas horas ya estaba listo y con garantía.',
      },
    ],
  },

  'taller-ejemplo-1': {
    nombre: 'AutoTech Pro Panamá',
    ciudadZona: 'San Francisco, Ciudad de Panamá',
    direccionDetalle: 'Calle 74 Este, San Francisco, Galera #2',
    whatsappNumero: '50761111111',
    telefonoDisplay: '+507 6111-1111',
    ratingGoogle: '4.9',
    cantidadResenas: '112',
    horario: 'Lun–Vie: 7:30 AM – 5:30 PM • Sáb: 8:00 AM – 2:00 PM',
    linkWaze: 'https://waze.com/ul?q=San%20Francisco%20Ciudad%20de%20Panama',
    linkGoogleMaps: 'https://maps.google.com/?q=San+Francisco,+Ciudad+de+Panama',
    heroImageUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1600&q=80',
    metodosPago: ['Yappy', 'ACH', 'Tarjeta', 'Efectivo'],
    especialidades: [
      {
        id: 'frenos',
        titulo: 'Frenos de Alto Rendimiento',
        descripcion:
          'Pastillas cerámicas, discos ventilados, líquido DOT 4 y calibración completa del sistema.',
        servicioCotizador: 'Frenos',
        icono: 'frenos',
      },
      {
        id: 'escaneo',
        titulo: 'Escaneo Computarizado Multimarcas',
        descripcion:
          'Equipos de diagnóstico oficial para motor, transmisión, airbag, ABS y módulos electrónicos.',
        servicioCotizador: 'Escaneo Computarizado',
        icono: 'escaneo',
      },
      {
        id: 'aire',
        titulo: 'Aire Acondicionado Automotriz',
        descripcion:
          'Prueba de vacío con nitrógeno, limpieza de evaporador, condensadores y recarga precisa.',
        servicioCotizador: 'Aire Acondicionado Automotriz',
        icono: 'aire',
      },
      {
        id: 'mantenimiento',
        titulo: 'Mantenimiento Preventivo',
        descripcion:
          'Paquetes por kilometraje con aceites 100% sintéticos certificados y revisión de 30 puntos.',
        servicioCotizador: 'Mantenimiento Preventivo / Cambio de Aceite',
        icono: 'mantenimiento',
      },
      {
        id: 'suspension',
        titulo: 'Suspensión y Dirección',
        descripcion:
          'Reemplazo de amortiguadores, brazos de control, cremalleras y terminales de dirección.',
        servicioCotizador: 'Suspensión y Tren Delantero',
        icono: 'suspension',
      },
      {
        id: 'transmision',
        titulo: 'Transmisión Automática y CVT',
        descripcion:
          'Cambio de fluido específico OEM, filtro de transmisión y diagnóstico electrónico de solenoides.',
        servicioCotizador: 'Transmisión',
        icono: 'transmision',
      },
    ],
    resenasReales: [
      {
        autor: 'Miguel Ángel Arosemena',
        estrellas: 5,
        texto:
          'Me resolvieron una falla de Check Engine en mi Honda CR-V que en otros dos lugares no encontraron. Diagnóstico en una hora y precio justo.',
      },
      {
        autor: 'Valeria Quintero',
        estrellas: 5,
        texto:
          'Súper transparentes. Me enviaron fotos y cotización por WhatsApp antes de cambiar los amortiguadores. Entrega puntual en San Francisco.',
      },
      {
        autor: 'Jorge Luis Batista',
        estrellas: 5,
        texto:
          'Excelente servicio de mantenimiento de caja CVT para mi Nissan X-Trail. Todo con factura, garantía y pago directo con Yappy.',
      },
    ],
  },

  'taller-ejemplo-2': {
    nombre: 'Centro Automotriz El Dorado',
    ciudadZona: 'Tumba Muerto, Ciudad de Panamá',
    direccionDetalle: 'Av. Ricardo J. Alfaro, entrando por El Dorado, Local 8',
    whatsappNumero: '50762222222',
    telefonoDisplay: '+507 6222-2222',
    ratingGoogle: '4.7',
    cantidadResenas: '89',
    horario: 'Lun–Sáb: 8:00 AM – 6:00 PM',
    linkWaze: 'https://waze.com/ul?q=Tumba%20Muerto%20El%20Dorado%20Panama',
    linkGoogleMaps: 'https://maps.google.com/?q=El+Dorado,+Ciudad+de+Panama',
    heroImageUrl:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1600&q=80',
    metodosPago: ['Yappy', 'ACH', 'Tarjeta', 'Efectivo'],
    especialidades: [
      {
        id: 'frenos',
        titulo: 'Frenos',
        descripcion:
          'Revisión inmediata de balatas, discos, tambores y cilindros con prueba de frenado.',
        servicioCotizador: 'Frenos',
        icono: 'frenos',
      },
      {
        id: 'escaneo',
        titulo: 'Escaneo Computarizado',
        descripcion:
          'Lectura precisa de fallas de encendido, consumo elevado de combustible y sensores.',
        servicioCotizador: 'Escaneo Computarizado',
        icono: 'escaneo',
      },
      {
        id: 'aire',
        titulo: 'Aire Acondicionado',
        descripcion:
          'Mantenimiento completo para el clima de Panamá: compresor, válvula de expansión y gas.',
        servicioCotizador: 'Aire Acondicionado Automotriz',
        icono: 'aire',
      },
      {
        id: 'mantenimiento',
        titulo: 'Mantenimiento Preventivo',
        descripcion:
          'Cambio de aceite y filtros en menos de una hora para autos de uso diario y flotas.',
        servicioCotizador: 'Mantenimiento Preventivo / Cambio de Aceite',
        icono: 'mantenimiento',
      },
      {
        id: 'suspension',
        titulo: 'Suspensión y Tren Delantero',
        descripcion:
          'Reparación completa de tren delantero para las calles de la ciudad, sin ruidos ni desajuste.',
        servicioCotizador: 'Suspensión y Tren Delantero',
        icono: 'suspension',
      },
      {
        id: 'transmision',
        titulo: 'Transmisión',
        descripcion:
          'Mantenimiento preventivo, cambio de empaques, sellos y corrección de deslizamientos.',
        servicioCotizador: 'Transmisión',
        icono: 'transmision',
      },
    ],
    resenasReales: [
      {
        autor: 'Luis Fernando Samaniego',
        estrellas: 5,
        texto:
          'Llevo mi Toyota Corolla aquí desde hace dos años. Siempre cumplen el tiempo prometido y no inventan daños innecesarios.',
      },
      {
        autor: 'Patricia Morales',
        estrellas: 5,
        texto:
          'Cotizar por WhatsApp fue rapidísimo. Me atendieron el mismo sábado para frenos y cambio de aceite sin hacer fila.',
      },
      {
        autor: 'Eduardo Herrera',
        estrellas: 4,
        texto:
          'Muy buena ubicación en Tumba Muerto, taller ordenado y repuestos de buena marca. Recomendados para mantenimiento preventivo.',
      },
    ],
  },
};
