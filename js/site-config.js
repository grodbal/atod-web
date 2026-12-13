/* Datos compartidos de ATOD. Mantener aquí los valores de contacto confirmados. */
window.ATOD_CONFIG = Object.freeze({
  brand: 'ATOD',
  displayName: 'ATOD Asistencia Técnica Odontológica',
  domain: 'https://atod.com.pe',
  coverage: 'Todo el Perú',
  phoneDisplay: '+51 904 105 051',
  phoneHref: 'tel:+51904105051',
  whatsappNumber: '51904105051',
  whatsappBase: 'https://wa.me/51904105051',
  email: 'info@atod.com.pe',
  emailHref: 'mailto:info@atod.com.pe',
  emailStatus: 'confirmado y operativo',
  social: Object.freeze({
    facebook: 'https://www.facebook.com/atodydesign',
    instagram: null,
    youtube: null,
    linkedin: null,
    tiktok: null
  }),
  privacy: Object.freeze({
    dataController: 'WILFREDO RODRIGUEZ CARRRION',
    privacyPolicyUrl: null,
    termsUrl: null
  }),
  messages: {
    service: 'Hola ATOD, estoy interesado en solicitar asistencia técnica para mi equipo odontológico.',
    contact: 'Hola ATOD, deseo solicitar información sobre un servicio técnico.',
    plan: 'Hola ATOD, estoy interesado en recibir información sobre un plan de mantenimiento.',
    course: (courseName) => `Hola ATOD, estoy interesado en recibir información sobre el curso de ${courseName}.`
  }
});

window.atodWhatsAppUrl = function atodWhatsAppUrl(message) {
  return `${window.ATOD_CONFIG.whatsappBase}?text=${encodeURIComponent(message)}`;
};
