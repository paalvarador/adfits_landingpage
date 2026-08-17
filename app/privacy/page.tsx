export default function PrivacyPolicy() {
  return (
    <div className="bg-[#121212] text-white min-h-screen p-10 font-sans">
      <div className="max-w-3xl mx-auto leading-relaxed text-gray-300">
        <h1 className="text-4xl font-black italic text-[#CCFF00] mb-8">
          POLÍTICA DE PRIVACIDAD
        </h1>
        <p className="mb-4">
          <strong>Última actualización: 10 de febrero de 2026</strong>
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-4">
          1. INFORMACIÓN QUE RECOLECTAMOS
        </h2>
        <p>
          En AD Fits recolectamos datos personales como nombre, correo
          electrónico y número de teléfono para la creación de cuentas de
          usuario. Para el registro de Boxes, recolectamos datos del
          establecimiento y ubicación.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-4">
          2. PROCESAMIENTO DE PAGOS
        </h2>
        <p>
          La suscripción del dueño del Box se procesa exclusivamente a través
          de Google Play (Android) o el App Store (iOS), como una compra
          dentro de la aplicación gestionada por dichas plataformas. AD Fits
          no almacena información de tarjetas de crédito o débito en sus
          servidores. Los pagos que los atletas realizan a su Box (efectivo o
          transferencia) se registran manualmente por el coach y no pasan por
          ninguna pasarela de pago.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-4">
          3. USO DE LOS DATOS
        </h2>
        <p>
          Tus datos se utilizan exclusivamente para la gestión de tu Box,
          personalización del dashboard y comunicaciones de servicio. No
          vendemos datos a terceros.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-4">
          4. ELIMINACIÓN DE CUENTA
        </h2>
        <p>
          Los usuarios pueden solicitar la eliminación de sus datos en cualquier
          momento desde la configuración de la app. La cuenta entra en un
          periodo de gracia de 30 días antes del borrado definitivo. También
          puedes escribirnos a soporte@adfits.com.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-4">
          5. USO DE LA CÁMARA
        </h2>
        <p>
          AD Fits requiere acceso a la cámara de tu dispositivo exclusivamente
          para la funcionalidad de escaneo de códigos QR. Este permiso se
          utiliza únicamente para registrar tu asistencia a las clases y validar
          accesos en tu Box. No capturamos, almacenamos ni compartimos imágenes
          o videos personales.
        </p>

        <div className="mt-12 pt-8 border-t border-white/10">
          <a href="/" className="text-[#CCFF00] hover:underline">
            ← Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}
