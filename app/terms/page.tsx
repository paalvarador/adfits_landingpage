export default function TermsOfService() {
  return (
    <div className="bg-[#121212] text-white min-h-screen p-10 font-sans">
      <div className="max-w-3xl mx-auto leading-relaxed text-gray-300">
        <h1 className="text-4xl font-black italic text-[#CCFF00] mb-8">TÉRMINOS Y CONDICIONES</h1>
        
        <h2 className="text-xl font-bold text-white mt-8 mb-4">1. DESCRIPCIÓN DEL SERVICIO</h2>
        <p>AD Fits es un software por suscripción (SaaS) para la gestión de centros deportivos. El acceso se otorga tras el registro y pago del plan correspondiente.</p>
        
        <h2 className="text-xl font-bold text-white mt-8 mb-4">2. PAGOS Y CANCELACIONES</h2>
        <p>Las suscripciones pueden ser mensuales o anuales y se gestionan a través de Google Play (Android) o el App Store (iOS), renovándose automáticamente al final de cada periodo. El usuario puede cancelar en cualquier momento desde los ajustes de su cuenta en la tienda correspondiente (Google Play → Suscripciones, o Ajustes → Apple ID → Suscripciones), manteniendo el acceso hasta el final del periodo pagado.</p>
        
        <h2 className="text-xl font-bold text-white mt-8 mb-4">3. RESPONSABILIDAD</h2>
        <p>AD Fits no se responsabiliza por el mal uso de la plataforma por parte de los usuarios ni por incidentes físicos ocurridos en los establecimientos registrados.</p>
        
        <div className="mt-12 pt-8 border-t border-white/10">
          <a href="/" className="text-[#CCFF00] hover:underline">← Volver al inicio</a>
        </div>
      </div>
    </div>
  );
}