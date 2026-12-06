import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Wrench,
  Star,
  MessageCircle,
  Navigation,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  FileCheck2,
  Zap,
  Disc,
  Cpu,
  Wind,
  SlidersHorizontal,
  Cog,
  ChevronRight,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

/**
 * ============================================================================
 * CARGADOR AUTOMÁTICO DE CLIENTES (src/clientes/*.json)
 * Agrega cualquier archivo .json en src/clientes/ y consúltalo vía ?taller=slug
 * o fíjalo en la raíz "/" mediante la variable de entorno VITE_CLIENTE_FIJO.
 * ============================================================================
 */
const modulosClientes = import.meta.glob('./clientes/*.json', { eager: true });

const CLIENTES = Object.entries(modulosClientes).reduce((acc, [ruta, modulo]) => {
  const match = ruta.match(/\/([^/]+)\.json$/i);
  if (match) {
    const slug = match[1].toLowerCase();
    acc[slug] = modulo.default || modulo;
  }
  return acc;
}, {});

const DEFAULT_HERO_IMAGE = '/heroes/mecanica-general.webp';

const PILARES_HERO_FLOTANTE = [
  {
    titulo: 'Diagnóstico claro antes de reparar',
    detalle: 'Presupuesto aprobado antes de intervenir tu auto.',
    Icono: FileCheck2,
  },
  {
    titulo: 'Garantía por escrito en mano de obra',
    detalle: 'Respaldo real en cada reparación y mantenimiento.',
    Icono: ShieldCheck,
  },
  {
    titulo: 'Atención directa por WhatsApp',
    detalle: 'Pre-cotiza y agenda tu cita en segundos.',
    Icono: MessageCircle,
  },
];

const METODOS_PAGO_DEFAULT = ['Yappy', 'ACH', 'Tarjeta', 'Efectivo'];

const SERVICIOS_COTIZADOR_DEFAULT = [
  'Mantenimiento Preventivo / Cambio de Aceite',
  'Frenos',
  'Escaneo Computarizado',
  'Aire Acondicionado Automotriz',
  'Transmisión',
  'Suspensión y Tren Delantero',
  'Otro',
];

const NAV_LINKS = [
  { href: '#cotizador', label: 'Cotizador' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#garantia', label: 'Garantía' },
  { href: '#ubicacion', label: 'Ubicación' },
];

const PILARES_CONFIANZA = [
  {
    titulo: 'Cotización clara antes de desarmar',
    descripcion:
      'Revisamos tu vehículo y te enviamos el presupuesto detallado para tu aprobación previa. Cero trabajos sin autorización.',
    Icono: FileCheck2,
  },
  {
    titulo: 'Repuestos de calidad garantizada',
    descripcion:
      'Instalamos piezas originales y marcas certificadas OEM para proteger tu motor y respaldar cada reparación por escrito.',
    Icono: ShieldCheck,
  },
  {
    titulo: 'Atención rápida sin filas eternas',
    descripcion:
      'Agendamos tu llegada directo por WhatsApp para diagnosticar a tiempo y reducir al mínimo los días sin tu vehículo.',
    Icono: Zap,
  },
];

const ICONOS_ESPECIALIDAD = {
  frenos: Disc,
  escaneo: Cpu,
  aire: Wind,
  mantenimiento: Wrench,
  suspension: SlidersHorizontal,
  transmision: Cog,
};

function obtenerTallerActivo() {
  const clienteFijo = (import.meta.env.VITE_CLIENTE_FIJO || '').trim().toLowerCase();
  const respaldo =
    (clienteFijo && Object.prototype.hasOwnProperty.call(CLIENTES, clienteFijo)
      ? CLIENTES[clienteFijo]
      : null) ||
    CLIENTES.demo ||
    Object.values(CLIENTES)[0];

  if (typeof window === 'undefined') {
    return respaldo;
  }

  const slugParam = new URLSearchParams(window.location.search).get('taller');
  const slugNormalizado = slugParam ? slugParam.trim().toLowerCase() : '';

  if (slugNormalizado && Object.prototype.hasOwnProperty.call(CLIENTES, slugNormalizado)) {
    return CLIENTES[slugNormalizado];
  }

  return respaldo;
}

function Estrellas({ cantidad = 5, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${cantidad} de 5 estrellas`}>
      {Array.from({ length: cantidad }).map((_, idx) => (
        <Star
          key={idx}
          size={size}
          className="fill-[#F59E0B] text-[#F59E0B] shrink-0"
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default function App() {
  const TALLER_CONFIG = useMemo(() => obtenerTallerActivo(), []);

  const metodosPago = TALLER_CONFIG.metodosPago?.length
    ? TALLER_CONFIG.metodosPago
    : METODOS_PAGO_DEFAULT;

  const opcionesServicios = useMemo(() => {
    if (TALLER_CONFIG.serviciosCotizador?.length) {
      return TALLER_CONFIG.serviciosCotizador;
    }
    return SERVICIOS_COTIZADOR_DEFAULT;
  }, [TALLER_CONFIG]);

  const resenas = Array.isArray(TALLER_CONFIG.resenasReales) ? TALLER_CONFIG.resenasReales : [];

  const resolverHeroImage = (config) =>
    config.heroImage?.trim() || config.heroImageUrl?.trim() || DEFAULT_HERO_IMAGE;

  const [servicio, setServicio] = useState(() => opcionesServicios[0]);
  const [vehiculo, setVehiculo] = useState('');
  const [anio, setAnio] = useState('');
  const [detalle, setDetalle] = useState('');
  const [errores, setErrores] = useState({});
  const [ultimoEnlaceWa, setUltimoEnlaceWa] = useState('');
  const [heroImage, setHeroImage] = useState(() => resolverHeroImage(TALLER_CONFIG));

  const vehiculoInputRef = useRef(null);

  useEffect(() => {
    document.title = `${TALLER_CONFIG.nombre} | ${TALLER_CONFIG.ciudadZona}`;
    setServicio(opcionesServicios[0]);
    setHeroImage(resolverHeroImage(TALLER_CONFIG));
  }, [TALLER_CONFIG, opcionesServicios]);

  const handleHeroImgError = () => {
    if (heroImage !== DEFAULT_HERO_IMAGE) {
      setHeroImage(DEFAULT_HERO_IMAGE);
    }
  };

  const construirEnlaceWhatsApp = ({ servicioVal, vehiculoVal, anioVal, detalleVal }) => {
    const detalleTexto = detalleVal.trim() ? detalleVal.trim() : 'Ninguno adicional';
    const mensaje = `Hola ${TALLER_CONFIG.nombre}, vengo desde su página web y quisiera cotizar:
• Servicio: ${servicioVal}
• Vehículo: ${vehiculoVal.trim()} (${anioVal.trim()})
• Detalle: ${detalleTexto}
¿Tienen disponibilidad para revisarlo?`;

    return `https://wa.me/${TALLER_CONFIG.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
  };

  const irAlCotizador = (servicioPreseleccionado) => {
    if (servicioPreseleccionado && opcionesServicios.includes(servicioPreseleccionado)) {
      setServicio(servicioPreseleccionado);
    }
    const el = document.getElementById('cotizador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (servicioPreseleccionado && vehiculoInputRef.current) {
      window.setTimeout(() => {
        vehiculoInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleSubmitCotizacion = (e) => {
    e.preventDefault();

    const nuevosErrores = {};
    if (!vehiculo.trim()) {
      nuevosErrores.vehiculo = 'Indica la marca y modelo de tu vehículo.';
    }
    if (!anio.trim()) {
      nuevosErrores.anio = 'Indica el año del vehículo.';
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setErrores({});
    const url = construirEnlaceWhatsApp({
      servicioVal: servicio,
      vehiculoVal: vehiculo,
      anioVal: anio,
      detalleVal: detalle,
    });
    setUltimoEnlaceWa(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const telefonoHref = `tel:${TALLER_CONFIG.telefonoDisplay.replace(/[^+\d]/g, '')}`;
  const whatsappNumeroActivo = TALLER_CONFIG.whatsappNumero || TALLER_CONFIG.whatsapp || '';
  const whatsappDirectoHeaderHref = `https://wa.me/${whatsappNumeroActivo}?text=${encodeURIComponent(
    `Hola ${TALLER_CONFIG.nombre}, vi su página web y quisiera hacer una consulta directa.`
  )}`;

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      {/* =====================================================================
          1. HEADER STICKY EDITORIAL
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#09090B]/85 backdrop-blur-xl border-b border-[#27272A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Identidad + Badge discreto de calificación */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 min-w-0 group focus:outline-none"
          >
            <span className="w-9 h-9 rounded-lg bg-[#121215] border border-[#27272A] flex items-center justify-center shrink-0 group-hover:border-[#2563EB]/70 transition-colors">
              <Wrench className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base text-white tracking-tight truncate">
                {TALLER_CONFIG.nombre}
              </span>
              <span
                className="inline-flex items-center gap-1 shrink-0 rounded-md bg-[#121215] border border-[#27272A] px-2 py-0.5 text-[11px] sm:text-xs font-semibold text-zinc-200"
                title={`${TALLER_CONFIG.ratingGoogle} estrellas en Google (${TALLER_CONFIG.cantidadResenas} reseñas)`}
              >
                <Star
                  className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                {TALLER_CONFIG.ratingGoogle}
              </span>
            </div>
          </a>

          {/* Navegación editorial con subrayado animado */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-editorial text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA compacto directo a WhatsApp */}
          <a
            href={whatsappDirectoHeaderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] active:bg-[#166534] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg transition-all duration-150 shadow-sm shadow-black/40 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* ===================================================================
            2. HERO AUTOMOTRIZ DE ALTO CONTRASTE + KEN BURNS
        =================================================================== */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#09090B] min-h-[540px] sm:min-h-[580px] lg:min-h-[640px] flex items-center"
        >
          {/* Imagen de fondo con enfoque preciso y Ken Burns cinematográfico */}
          <img
            src={heroImage}
            alt=""
            loading="eager"
            decoding="async"
            onError={handleHeroImgError}
            className="absolute inset-0 w-full h-full object-cover object-[72%_center] md:object-center z-0 animate-hero-kenburns"
          />

          {/* Degradado direccional móvil (oscuro abajo -> foto visible arriba) */}
          <div
            className="pointer-events-none absolute inset-0 z-10 md:hidden bg-gradient-to-t from-[#09090B] via-[#09090B]/75 to-[#09090B]/25"
            aria-hidden="true"
          />

          {/* Degradado direccional escritorio (oscuro a la izquierda -> foto nítida a la derecha) */}
          <div
            className="pointer-events-none absolute inset-0 z-10 hidden md:block bg-gradient-to-r from-[#09090B] via-[#09090B]/70 to-transparent"
            aria-hidden="true"
          />

          {/* Contenido del Hero en z-20 */}
          <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
            <div className="max-w-2xl">
              {/* Badge superior con estrellas de Google Maps */}
              <div className="inline-flex items-center gap-2 max-w-full rounded-full bg-[#121215]/90 backdrop-blur-sm border border-[#27272A] px-3.5 py-1.5 mb-5 sm:mb-6 shadow-sm">
                <Star
                  className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-medium text-zinc-200 leading-tight">
                  <strong className="text-[#F59E0B] font-semibold">
                    {TALLER_CONFIG.ratingGoogle}
                  </strong>{' '}
                  ({TALLER_CONFIG.cantidadResenas} reseñas en Google) •{' '}
                  <span className="text-zinc-300">{TALLER_CONFIG.ciudadZona}</span>
                </span>
              </div>

              {/* Titular directo con jerarquía editorial marcada */}
              <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
                Diagnóstico preciso y reparación garantizada sin sorpresas.
              </h1>

              {/* Subtítulo directo sin texto de relleno */}
              <p className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-[1.15rem] text-zinc-200 leading-relaxed max-w-xl">
                Presupuesto claro antes de desarmar tu vehículo. Mecánica confiable, repuestos de
                calidad y entrega puntual para que vuelvas a rodar con seguridad.
              </p>

              {/* Dos botones principales */}
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
                <a
                  href="#cotizador"
                  onClick={(e) => {
                    e.preventDefault();
                    irAlCotizador();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] active:bg-[#166534] active:scale-[0.98] text-white font-semibold text-base px-6 py-3.5 rounded-xl transition-all duration-150 shadow-lg shadow-black/50"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Pre-cotizar por WhatsApp
                </a>

                <a
                  href={TALLER_CONFIG.linkWaze}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#121215]/90 backdrop-blur-sm hover:bg-[#1C1C21] active:bg-[#18181B] active:scale-[0.98] text-zinc-100 font-semibold text-base px-6 py-3.5 rounded-xl border border-[#27272A] hover:border-[#2563EB]/60 transition-all duration-150"
                >
                  <Navigation className="w-5 h-5 text-[#2563EB] shrink-0" aria-hidden="true" />
                  Cómo llegar (Waze)
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Bloque flotante de confianza en el borde inferior del Hero */}
        <div className="-mt-10 relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#121215] border border-[#27272A] rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/60 transition-all duration-200 hover:-translate-y-0.5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:divide-x md:divide-[#27272A]">
              {PILARES_HERO_FLOTANTE.map(({ titulo, detalle, Icono }, idx) => (
                <div
                  key={titulo}
                  className={`flex items-start gap-3.5 ${
                    idx > 0 ? 'pt-4 border-t border-[#27272A] md:pt-0 md:border-t-0 md:pl-6' : ''
                  } ${idx < PILARES_HERO_FLOTANTE.length - 1 ? 'md:pr-6' : ''}`}
                >
                  <span className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-center text-[#2563EB] shrink-0">
                    <Icono className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                      {titulo}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-zinc-400 leading-snug">
                      {detalle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===================================================================
            3. PRE-COTIZADOR INTELIGENTE A WHATSAPP (#cotizador)
        =================================================================== */}
        <section id="cotizador" className="py-12 sm:py-16 border-b border-[#27272A]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#121215] border border-[#27272A] hover:border-zinc-700/80 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 transition-all duration-200 hover:-translate-y-0.5">
              {/* Barra superior de énfasis */}
              <div className="h-1 w-full bg-[#16A34A]" aria-hidden="true" />

              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-2.5 py-1 rounded-md">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    Cotización rápida en 20 segundos
                  </span>
                  <span className="text-xs text-zinc-400">Respuesta directa por WhatsApp</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Pre-cotiza tu reparación ahora
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
                  Indica los datos básicos de tu auto para enviarte el estimado y disponibilidad sin
                  perder tiempo.
                </p>

                <form onSubmit={handleSubmitCotizacion} noValidate className="mt-6 space-y-4">
                  {/* Servicio requerido */}
                  <div>
                    <label
                      htmlFor="servicio"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Servicio requerido
                    </label>
                    <select
                      id="servicio"
                      name="servicio"
                      value={servicio}
                      onChange={(e) => setServicio(e.target.value)}
                      className="w-full h-12 rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 focus:outline-none px-3.5 text-base text-white transition-colors"
                    >
                      {opcionesServicios.map((opcion) => (
                        <option key={opcion} value={opcion} className="bg-[#09090B] text-white">
                          {opcion}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Marca/Modelo y Año en grid compacto */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="vehiculo"
                        className="block text-sm font-medium text-zinc-200 mb-1.5"
                      >
                        Marca y modelo del vehículo
                      </label>
                      <input
                        ref={vehiculoInputRef}
                        id="vehiculo"
                        name="vehiculo"
                        type="text"
                        autoComplete="off"
                        value={vehiculo}
                        onChange={(e) => {
                          setVehiculo(e.target.value);
                          if (errores.vehiculo) {
                            setErrores((prev) => ({ ...prev, vehiculo: undefined }));
                          }
                        }}
                        placeholder="Ej. Toyota Hilux, Hyundai i10, Kia Picanto"
                        className={`w-full h-12 rounded-xl bg-[#09090B] border px-3.5 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition-colors ${
                          errores.vehiculo
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30'
                            : 'border-[#27272A] focus:border-[#2563EB] focus:ring-[#2563EB]/30'
                        }`}
                      />
                      {errores.vehiculo && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errores.vehiculo}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="anio"
                        className="block text-sm font-medium text-zinc-200 mb-1.5"
                      >
                        Año del vehículo
                      </label>
                      <input
                        id="anio"
                        name="anio"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={anio}
                        onChange={(e) => {
                          const soloDigitos = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                          setAnio(soloDigitos);
                          if (errores.anio) {
                            setErrores((prev) => ({ ...prev, anio: undefined }));
                          }
                        }}
                        placeholder="Ej. 2019"
                        className={`w-full h-12 rounded-xl bg-[#09090B] border px-3.5 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition-colors ${
                          errores.anio
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30'
                            : 'border-[#27272A] focus:border-[#2563EB] focus:ring-[#2563EB]/30'
                        }`}
                      />
                      {errores.anio && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errores.anio}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Síntoma o detalle breve */}
                  <div>
                    <label
                      htmlFor="detalle"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Síntoma o detalle breve{' '}
                      <span className="text-zinc-500 font-normal">(opcional)</span>
                    </label>
                    <textarea
                      id="detalle"
                      name="detalle"
                      rows={2}
                      value={detalle}
                      onChange={(e) => setDetalle(e.target.value)}
                      placeholder="Ej. Suena al frenar, luz de Check Engine encendida, el aire dejó de enfriar..."
                      className="w-full rounded-xl bg-[#09090B] border border-[#27272A] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 focus:outline-none px-3.5 py-2.5 text-base text-white placeholder:text-zinc-500 resize-none transition-colors"
                    />
                  </div>

                  {/* Botón principal de envío */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] active:bg-[#166534] active:scale-[0.98] text-white font-bold text-base px-6 py-4 rounded-xl transition-all duration-150 shadow-lg shadow-black/40 cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      Enviar pre-cotización por WhatsApp
                    </button>

                    <p className="mt-2.5 text-center text-xs text-zinc-400">
                      Se abrirá WhatsApp con tu solicitud ordenada y lista para cotizar. Sin
                      compromiso.
                    </p>

                    {ultimoEnlaceWa && (
                      <div className="mt-3 p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-300">
                        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          Pre-cotización lista para enviar.
                        </span>
                        <a
                          href={ultimoEnlaceWa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#2563EB] hover:text-blue-400 font-semibold underline underline-offset-2"
                        >
                          Si no se abrió WhatsApp, toca aquí
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. GRID DE SERVICIOS (ALIMENTADO DESDE src/clientes/*.json)
        =================================================================== */}
        <section id="servicios" className="py-12 sm:py-16 border-b border-[#27272A]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
                Especialidades del taller
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Servicios mecánicos con diagnóstico preciso
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-400">
                Atendemos vehículos sedán, SUV y pick-up con equipo de diagnóstico profesional.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TALLER_CONFIG.especialidades.map((item) => {
                const IconoServicio = ICONOS_ESPECIALIDAD[item.icono] || Wrench;
                return (
                  <article
                    key={item.id || item.titulo}
                    className="group bg-[#121215] border border-[#27272A] hover:border-[#2563EB]/60 rounded-xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#09090B] border border-[#27272A] group-hover:border-[#2563EB]/50 flex items-center justify-center text-[#2563EB] transition-colors">
                        <IconoServicio className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-white tracking-tight">
                        {item.titulo}
                      </h3>
                      <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                        {item.descripcion}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#27272A]/80">
                      <button
                        type="button"
                        onClick={() => irAlCotizador(item.servicioCotizador)}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-blue-400 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                      >
                        Cotizar este servicio
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. BLOQUE DE CONFIANZA Y GARANTÍA + RESEÑAS REALES DE GOOGLE
        =================================================================== */}
        <section id="garantia" className="py-12 sm:py-16 bg-[#121215]/45 border-b border-[#27272A]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/25 px-2.5 py-1 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Respaldo y garantía
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Por qué los conductores en Panamá confían su auto con nosotros
              </h2>
            </div>

            {/* 3 Pilares concretos */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
              {PILARES_CONFIANZA.map(({ titulo, descripcion, Icono }) => (
                <div
                  key={titulo}
                  className="bg-[#121215] border border-[#27272A] hover:border-zinc-700 rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center text-[#2563EB]">
                    <Icono className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base sm:text-lg font-bold text-white leading-snug">
                    {titulo}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">{descripcion}</p>
                </div>
              ))}
            </div>

            {/* Reseñas reales de Google Maps */}
            <div className="mt-10 pt-8 border-t border-[#27272A]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Opiniones verificadas en Google Maps
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-sm text-zinc-300">
                    <Estrellas cantidad={5} size={15} />
                    <span className="font-semibold text-[#F59E0B]">
                      {TALLER_CONFIG.ratingGoogle}
                    </span>
                    <span className="text-zinc-400">
                      • {TALLER_CONFIG.cantidadResenas} reseñas de clientes
                    </span>
                  </div>
                </div>

                <a
                  href={TALLER_CONFIG.linkGoogleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-blue-400 transition-colors"
                >
                  Ver todas en Google Maps
                  <ExternalLink className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                </a>
              </div>

              {resenas.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {resenas.map((resena, idx) => (
                    <blockquote
                      key={`${resena.autor}-${idx}`}
                      className="bg-[#09090B] border border-[#27272A] hover:border-zinc-700 rounded-xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Estrellas cantidad={resena.estrellas} size={14} />
                          <span className="text-[11px] font-medium text-zinc-400 bg-[#121215] border border-[#27272A] px-2 py-0.5 rounded">
                            Google
                          </span>
                        </div>
                        <p className="mt-3 text-sm text-zinc-200 leading-relaxed">
                          &ldquo;{resena.texto}&rdquo;
                        </p>
                      </div>
                      <footer className="mt-4 pt-3 border-t border-[#27272A]/70 flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-[#121215] border border-[#27272A] text-xs font-bold text-zinc-200 flex items-center justify-center shrink-0">
                          {resena.autor.charAt(0).toUpperCase()}
                        </span>
                        <span className="text-sm font-semibold text-white">{resena.autor}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <div className="bg-[#09090B] border border-[#27272A] hover:border-zinc-700 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl font-extrabold text-white">
                        {TALLER_CONFIG.ratingGoogle}
                      </span>
                      <Estrellas cantidad={5} size={16} />
                    </div>
                    <p className="mt-1 text-sm text-zinc-400">
                      Calificación pública respaldada por {TALLER_CONFIG.cantidadResenas} reseñas
                      reales de clientes en Google Maps.
                    </p>
                  </div>
                  <a
                    href={TALLER_CONFIG.linkGoogleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#121215] hover:bg-[#1C1C21] active:scale-[0.98] text-zinc-100 font-semibold text-sm px-4 py-2.5 rounded-xl border border-[#27272A] hover:border-[#2563EB]/60 transition-all duration-150"
                  >
                    Leer reseñas en Google Maps
                    <ExternalLink className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. UBICACIÓN, HORARIOS Y MÉTODOS DE PAGO
        =================================================================== */}
        <section id="ubicacion" className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#121215] border border-[#27272A] rounded-2xl p-5 sm:p-8 transition-all duration-200 hover:-translate-y-0.5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Información de ubicación, horario y contacto */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
                      Visítanos en el taller
                    </span>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      Ubicación, horarios y formas de pago
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base">
                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center shrink-0 text-[#2563EB] mt-0.5">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">{TALLER_CONFIG.ciudadZona}</p>
                        {TALLER_CONFIG.direccionDetalle && (
                          <p className="text-sm text-zinc-400 mt-0.5">
                            {TALLER_CONFIG.direccionDetalle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center shrink-0 text-[#2563EB] mt-0.5">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">Horario de atención</p>
                        <p className="text-sm text-zinc-300 mt-0.5">{TALLER_CONFIG.horario}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#09090B] border border-[#27272A] flex items-center justify-center shrink-0 text-[#2563EB] mt-0.5">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">Teléfono / WhatsApp</p>
                        <a
                          href={telefonoHref}
                          className="text-sm text-[#2563EB] hover:text-blue-400 underline-offset-2 hover:underline mt-0.5 inline-block font-medium"
                        >
                          {TALLER_CONFIG.telefonoDisplay}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Badges de métodos de pago en Panamá */}
                  <div className="pt-4 border-t border-[#27272A]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                      <CreditCard className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                      Métodos de pago en Panamá
                    </div>
                    <div className="inline-flex flex-wrap items-center gap-2">
                      {metodosPago.map((metodo) => (
                        <span
                          key={metodo}
                          className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#09090B] border border-[#27272A] text-xs sm:text-sm font-semibold text-zinc-200"
                        >
                          {metodo}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-zinc-400">
                      Aceptamos {metodosPago.join(' • ')}
                    </p>
                  </div>
                </div>

                {/* Dos botones grandes de navegación */}
                <div className="lg:col-span-5 bg-[#09090B] border border-[#27272A] rounded-xl p-5 space-y-3">
                  <p className="text-sm font-semibold text-white">Llega directo sin perderte</p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Abre la ruta en tu app favorita de navegación y te esperamos en el taller.
                  </p>

                  <div className="pt-2 space-y-3">
                    <a
                      href={TALLER_CONFIG.linkWaze}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-[#2563EB] hover:bg-blue-500 active:bg-blue-700 active:scale-[0.98] text-white font-bold text-base px-5 py-4 rounded-xl transition-all duration-150 shadow-md shadow-black/40"
                    >
                      <Navigation className="w-5 h-5 shrink-0" aria-hidden="true" />
                      Abrir en Waze
                    </a>

                    <a
                      href={TALLER_CONFIG.linkGoogleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-[#121215] hover:bg-[#1C1C21] active:bg-[#18181B] active:scale-[0.98] text-zinc-100 font-bold text-base px-5 py-4 rounded-xl border border-[#27272A] hover:border-[#2563EB]/60 transition-all duration-150"
                    >
                      <MapPin className="w-5 h-5 text-[#2563EB] shrink-0" aria-hidden="true" />
                      Abrir en Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer minimalista con espacio extra en móvil para no quedar detrás de la barra fija */}
      <footer className="border-t border-[#27272A] bg-[#09090B] py-6 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {TALLER_CONFIG.nombre}. Todos los derechos reservados.
          </p>
          <p>{TALLER_CONFIG.ciudadZona}</p>
        </div>
      </footer>

      {/* =====================================================================
          7. BARRA FIJA INFERIOR SOLO EN MÓVIL (md:hidden)
      ===================================================================== */}
      <nav
        aria-label="Acciones rápidas móviles"
        className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-[#09090B]/95 backdrop-blur-md border-t border-[#27272A] px-3 pt-2.5 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.5)]"
      >
        <div className="grid grid-cols-[1fr_1.35fr] gap-2.5 max-w-md mx-auto">
          <a
            href={TALLER_CONFIG.linkWaze}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-[#121215] active:bg-[#1C1C21] active:scale-[0.98] text-zinc-100 font-semibold text-xs sm:text-sm py-3 px-2.5 rounded-xl border border-[#27272A] whitespace-nowrap transition-all duration-150"
          >
            <Navigation className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
            Cómo llegar
          </a>

          <a
            href="#cotizador"
            onClick={(e) => {
              e.preventDefault();
              irAlCotizador();
            }}
            className="inline-flex items-center justify-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] active:bg-[#166534] active:scale-[0.98] text-white font-semibold text-xs sm:text-sm py-3 px-2.5 rounded-xl shadow-md shadow-black/50 whitespace-nowrap transition-all duration-150"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            Cotizar por WhatsApp
          </a>
        </div>
      </nav>
    </div>
  );
}
