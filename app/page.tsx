"use client";
import { Black_Ops_One, Poppins } from "next/font/google";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Zap,
  Shield,
  Smartphone,
  ArrowRight,
  Activity,
  Timer,
  BookOpen,
  QrCode,
} from "lucide-react";
import React from "react";

const blackOps = Black_Ops_One({ weight: "400", subsets: ["latin"] });
const poppins = Poppins({ weight: ["400", "700", "900"], subsets: ["latin"] });

export default function LandingPage() {
  return (
    <div
      className={`${poppins.className} bg-[#121212] text-white min-h-screen selection:bg-[#CCFF00] selection:text-black`}
    >
      {/* --- NAVBAR --- */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto sticky top-0 bg-[#121212]/80 backdrop-blur-md z-50">
        <h1
          className={`${blackOps.className} text-2xl tracking-tighter text-[#CCFF00]`}
        >
          AD FITS
        </h1>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-[#CCFF00] transition">
            Funciones
          </a>
          <a href="#pricing" className="hover:text-[#CCFF00] transition">
            Precios
          </a>
          <a href="#faq" className="hover:text-[#CCFF00] transition">
            FAQ
          </a>
        </div>
        <button className="bg-[#CCFF00] text-black px-5 py-2 rounded-full font-bold text-sm hover:scale-105 transition active:scale-95">
          DESCARGAR APP
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 border border-[#CCFF00]/30 rounded-full text-[#CCFF00] text-xs font-bold mb-6 bg-[#CCFF00]/10"
          >
            DISPONIBLE PARA ANDROID E IOS
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`${blackOps.className} text-5xl md:text-7xl mb-6 leading-tight uppercase`}
          >
            TU BOX EN TU MANO,
            <br />
            <span className="text-[#CCFF00]">EL CONTROL EN TU MENTE.</span>
          </motion.h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            La plataforma definitiva para coaches que buscan profesionalizar su
            Box. Gestión de WODs, atletas y gestión de cobros en un solo lugar.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              className={`${blackOps.className} bg-[#CCFF00] text-black px-10 py-4 rounded-xl text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition uppercase`}
            >
              PROBAR 28 DÍAS GRATIS <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Decoración de fondo (Glow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#CCFF00]/10 rounded-full blur-[120px] -z-0" />
      </section>

      {/* --- FEATURES GRID --- */}
      <section id="features" className="py-24 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="text-[#CCFF00]" />}
              title="WODs y Horario Recurrente"
              desc="Programa los entrenamientos y arma tu horario semanal una sola vez: las clases se generan solas cada noche."
            />
            <FeatureCard
              icon={<Shield className="text-[#CCFF00]" />}
              title="Pagos y Deudas al Día"
              desc="Registra pagos en efectivo o transferencia, controla pagos parciales y envía recordatorios de deuda por WhatsApp con un clic."
            />
            <FeatureCard
              icon={<Activity className="text-[#CCFF00]" />}
              title="Métricas Pro"
              desc="Visualiza ingresos, atletas activos y asistencia de tu Box en tiempo real, exportables en PDF."
            />
            <FeatureCard
              icon={<Timer className="text-[#CCFF00]" />}
              title="Cronómetro Integrado"
              desc="AMRAP, EMOM, For Time y Tabata listos para proyectar en clase, sin apps externas."
            />
            <FeatureCard
              icon={<BookOpen className="text-[#CCFF00]" />}
              title="Diccionario de Ejercicios"
              desc="Más de 25 movimientos de CrossFit explicados con video, a disposición de coaches y atletas."
            />
            <FeatureCard
              icon={<QrCode className="text-[#CCFF00]" />}
              title="Check-in por QR"
              desc="Tus atletas registran su asistencia escaneando un QR y suben en el ranking mensual del Box."
            />
          </div>
        </div>
      </section>

      {/* --- SECCIÓN: CÓMO FUNCIONA --- */}
      <section
        id="how-it-works"
        className="py-24 px-6 relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h3
              className={`${blackOps.className} text-4xl mb-4 uppercase tracking-tighter text-[#CCFF00]`}
            >
              Lanza tu Box en 3 simples pasos
            </h3>
            <p className="text-gray-400">
              Sin configuraciones eternas. Diseñado para ser intuitivo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 z-0" />

            <StepCard
              number="01"
              icon={<Smartphone size={32} className="text-[#CCFF00]" />}
              title="Descarga la App"
              desc="Crea tu cuenta de administrador en segundos. Disponible para Android e iOS."
            />

            <StepCard
              number="02"
              icon={<Activity size={32} className="text-[#CCFF00]" />}
              title="Configura tu Box"
              desc="Define tu horario, moneda y sube tu primer WOD. Es así de fácil."
            />

            <StepCard
              number="03"
              icon={<CheckCircle size={32} className="text-[#CCFF00]" />}
              title="Valida y Activa"
              desc="Tus atletas notifican su pago, tú confirmas y les das el alta instantánea para empezar a entrenar."
            />
          </div>
        </div>
      </section>

      {/* --- SECCIÓN DE PLANES --- */}
      <section id="pricing" className="py-32 px-6">
        <div className="text-center mb-16">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`${blackOps.className} text-4xl md:text-5xl mb-4 uppercase`}
          >
            ELIGE EL PLAN PARA <span className="text-[#CCFF00]">TU BOX</span>
          </motion.h3>
          <p className="text-gray-400 max-w-xl mx-auto">
            Gestiona tu comunidad con la potencia que necesitas. Configura tu
            suscripción directamente desde la App (Google Play o App Store)
            tras tu periodo de prueba.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl border border-white/5 bg-white/5 hover:border-white/20 transition">
            <h4
              className={`${blackOps.className} text-lg text-gray-400 mb-4 text-center uppercase`}
            >
              BASIC
            </h4>
            <p className="text-sm text-gray-500 mb-6 text-center">
              Para boxes boutique o que están iniciando.
            </p>
            <ul className="space-y-4 mb-10 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Hasta 50
                Atletas
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" />{" "}
                WODs y Horario Recurrente
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Check-in
                por QR
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl border-2 border-[#CCFF00] bg-[#CCFF00]/5 relative transform md:scale-110 z-10 shadow-[0_0_40px_rgba(204,255,0,0.1)]">
            <div
              className={`${blackOps.className} absolute -top-4 left-1/2 -translate-x-1/2 bg-[#CCFF00] text-black text-[10px] px-4 py-1 rounded-full uppercase tracking-widest`}
            >
              Más Popular
            </div>
            <h4
              className={`${blackOps.className} text-xl text-[#CCFF00] mb-4 text-center uppercase`}
            >
              IDEAL
            </h4>
            <p className="text-sm text-white/70 mb-6 text-center">
              El control total para boxes en crecimiento.
            </p>
            <ul className="space-y-4 mb-10 text-sm text-white">
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Hasta 150
                Atletas
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" />{" "}
                Estadísticas de Ingresos
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Staff de
                Coaches Adicional
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Novedades
                y Anuncios del Box
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl border border-white/5 bg-white/5 hover:border-white/20 transition">
            <h4
              className={`${blackOps.className} text-lg text-gray-400 mb-4 text-center uppercase`}
            >
              PREMIUM
            </h4>
            <p className="text-sm text-gray-500 mb-6 text-center">
              Potencia ilimitada para centros de élite.
            </p>
            <ul className="space-y-4 mb-10 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Atletas
                Ilimitados
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Soporte
                Prioritario 24/7
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={16} className="text-[#CCFF00]" /> Exportación
                de Reportes en PDF
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button
            className={`${blackOps.className} bg-[#CCFF00] text-black px-12 py-5 rounded-2xl text-xl hover:shadow-[0_0_30px_rgba(204,255,0,0.5)] transition active:scale-95 uppercase`}
          >
            EMPIEZA TU PRUEBA DE 28 DÍAS GRATIS
          </button>
        </div>
      </section>

      {/* --- SECCIÓN: FAQ --- */}
      <section id="faq" className="py-24 px-6 bg-[#121212]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h3 className={`${blackOps.className} text-4xl mb-4 uppercase`}>
              Preguntas <span className="text-[#CCFF00]">Frecuentes</span>
            </h3>
            <p className="text-gray-400">
              Todo lo que necesitas saber antes de empezar.
            </p>
          </div>

          <div className="space-y-4">
            <FaqItem
              question="¿Realmente es gratis los primeros 28 días?"
              answer="Sí, totalmente. Tienes acceso a todas las funciones del plan IDEAL durante 28 días. No pedimos tarjeta de crédito para iniciar."
            />
            <FaqItem
              question="¿Cómo pago mi suscripción de AD Fits?"
              answer="Tu suscripción como dueño del Box se gestiona de forma segura a través de Google Play (Android) o el App Store (iOS). Se renueva automáticamente según el plan mensual o anual que elijas, y puedes cancelarla cuando quieras desde los ajustes de tu cuenta en la tienda."
            />
            <FaqItem
              question="¿Mis atletas también pagan por Google Play o App Store?"
              answer="No. El cobro a tus atletas se maneja de forma tradicional (efectivo o transferencia), y tú los activas en el sistema con un clic. La suscripción a través de la tienda es exclusivamente para tu pago como dueño del Box."
            />
            <FaqItem
              question="¿Qué pasa si decido no continuar después de la prueba gratis?"
              answer="Tu cuenta pasará a estado inactivo. No habrá cobros automáticos ni penalizaciones. Tus datos se guardarán por si decides volver más tarde."
            />
            <FaqItem
              question="¿Mis atletas tienen que pagar por la App?"
              answer="No, la descarga para atletas es gratuita. El servicio lo cubre el dueño del Box mediante su suscripción."
            />
            <FaqItem
              question="¿AD Fits funciona en iPhone?"
              answer="Sí. AD Fits está disponible tanto para Android (Google Play) como para iOS (App Store)."
            />
            <FaqItem
              question="¿Cómo puedo eliminar mi cuenta y mis datos personales?"
              answer="Puedes solicitar la eliminación de tu cuenta directamente desde tu Perfil en la App. Tu cuenta entrará en un periodo de gracia de 30 días donde permanecerá inactiva. Si no inicias sesión en ese tiempo, todos tus datos personales (PRs, asistencias y perfil) serán borrados permanentemente de nuestros servidores por seguridad y privacidad."
            />
          </div>
        </div>
      </section>

      {/* --- SECCIÓN SEGURIDAD DE DATOS (REQUERIDO POR GOOGLE) --- */}
      <section className="py-12 border-t border-white/5 bg-[#CCFF00]/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-4">
            <Shield className="text-[#CCFF00]" size={32} />
          </div>
          <h4 className={`${blackOps.className} text-xl mb-2 uppercase`}>
            Tu privacidad es nuestra prioridad
          </h4>
          <p className="text-gray-400 text-sm">
            Cumplimos con las políticas de Google Play y App Store sobre la
            eliminación de datos. Cualquier usuario puede solicitar el borrado
            de su información personal desde la App o enviando un correo a
            <span className="text-[#CCFF00]"> soporte@adfits.com</span>.
            Los datos se eliminan tras un periodo de resguardo de 30 días.
          </p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 border-t border-white/5 bg-[#121212]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <h1
                className={`${blackOps.className} text-3xl tracking-tighter text-[#CCFF00] mb-4`}
              >
                AD FITS
              </h1>
              <p className="text-gray-500 max-w-sm mb-6">
                La tecnología que tu Box necesita para pasar al siguiente nivel.
                Gestión inteligente, atletas felices.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:text-[#CCFF00] transition cursor-pointer">
                  <Activity size={18} />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-white uppercase italic">
                Plataforma
              </h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>
                  <a
                    href="#features"
                    className="hover:text-[#CCFF00] transition"
                  >
                    Funciones
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-[#CCFF00] transition"
                  >
                    Precios
                  </a>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.ardev.adfits"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CCFF00] transition"
                  >
                    Descargar en Google Play
                  </a>
                </li>
                <li>
                  <a
                    href="https://apps.apple.com/app/id6761405755"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CCFF00] transition"
                  >
                    Descargar en App Store
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-white uppercase italic">
                Legal
              </h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>
                  <a
                    href="#faq"
                    className="hover:text-[#CCFF00] transition flex items-center gap-2"
                  >
                    <Shield size={14} /> Política de Datos
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-[#CCFF00] transition flex items-center gap-2"
                  >
                    <CheckCircle size={14} /> Eliminación de Cuenta
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="hover:text-[#CCFF00] transition flex items-center gap-2"
                  >
                    <Shield size={14} /> Privacidad
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="hover:text-[#CCFF00] transition flex items-center gap-2"
                  >
                    <CheckCircle size={14} /> Términos
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:soporte@adfits.com"
                    className="hover:text-[#CCFF00] transition"
                  >
                    Soporte
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-xs">
              &copy; 2026 AD FITS. Hecho para atletas por atletas.
            </p>
            <div className="flex gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.ardev.adfits"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://img.shields.io/badge/Google_Play-Black?logo=googleplay&logoColor=white&style=for-the-badge"
                  alt="Google Play"
                  className="h-10 hover:scale-105 transition cursor-pointer"
                />
              </a>
              <a
                href="https://apps.apple.com/app/id6761405755"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://img.shields.io/badge/App_Store-Black?logo=apple&logoColor=white&style=for-the-badge"
                  alt="App Store"
                  className="h-10 hover:scale-105 transition cursor-pointer"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Componentes Pequeños
function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-[#CCFF00]/30 transition group">
      <div className="mb-4 p-3 bg-[#121212] w-fit rounded-2xl group-hover:scale-110 transition">
        {icon}
      </div>
      <h4
        className={`${blackOps.className} text-xl mb-2 uppercase italic tracking-tighter`}
      >
        {title}
      </h4>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function StepCard({
  number,
  icon,
  title,
  desc,
}: {
  number: string;
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative z-10 flex flex-col items-center text-center p-8 rounded-3xl bg-[#121212] border border-white/5 hover:border-[#CCFF00]/20 transition group"
    >
      <div
        className={`${blackOps.className} text-6xl text-white/5 absolute -top-6 left-1/2 -translate-x-1/2 group-hover:text-[#CCFF00]/10 transition pointer-events-none`}
      >
        {number}
      </div>
      <div className="mb-6 p-5 bg-white/5 rounded-2xl shadow-xl border border-white/5 group-hover:scale-110 transition">
        {icon}
      </div>
      <h4
        className={`${blackOps.className} text-xl mb-3 text-[#CCFF00] uppercase italic tracking-tighter`}
      >
        {title}
      </h4>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="border border-white/5 bg-white/5 rounded-2xl overflow-hidden transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition"
      >
        <span className="font-bold text-white pr-4">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-[#CCFF00] font-black text-xl"
        >
          {isOpen ? "−" : "+"}
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5 mt-2">
          {answer}
        </div>
      </motion.div>
    </div>
  );
}
