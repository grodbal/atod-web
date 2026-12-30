/* ATOD measurement layer.
 * Google Analytics, Google Ads and Meta Pixel are configured in GTM.
 * This script publishes privacy-safe interaction events only.
 */
(function () {
  if (window.atodTrack) return;
  window.dataLayer = window.dataLayer || [];

  const slug = window.location.pathname.toLowerCase().replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
  const isRegistration = /^inscripcion-curso-/.test(slug);
  const isCourse = /^curso-/.test(slug) || isRegistration;
  const isService = /^(servicio|reparacion|retapizado)-/.test(slug);
  const pageType = isRegistration ? 'inscripcion' : isCourse ? 'curso' : isService ? 'servicio' :
    slug === 'cursos' ? 'catalogo_cursos' : slug === 'servicios' ? 'catalogo_servicios' : 'general';
  const courseId = isCourse ? slug.replace(/^(inscripcion-)?curso-/, '') : '';
  const serviceId = isService ? slug : '';

  function push(event, params) {
    window.dataLayer.push({
      event,
      page_location: window.location.origin + window.location.pathname,
      page_path: window.location.pathname,
      page_title: document.title,
      page_type: pageType,
      course_id: courseId,
      service_id: serviceId,
      ...(params || {})
    });
  }

  function getUtmParams() {
    const params = new URLSearchParams(window.location.search);
    return ['source', 'medium', 'campaign', 'content', 'term'].reduce((result, key) => {
      const value = params.get('utm_' + key);
      // Do not copy free-form identifiers or email addresses to the data layer.
      if (value && /^[a-zA-Z0-9_.+-]{1,100}$/.test(value)) result['utm_' + key] = value;
      return result;
    }, {});
  }

  window.atodTrack = push;

  function install() {
    push('page_view_atod', getUtmParams());
    if (isCourse && !isRegistration || isService) push('atod_view_content');

    document.addEventListener('click', function (event) {
      const target = event.target;
      const link = target && typeof target.closest === 'function' ? target.closest('a[href]') : null;
      if (!link) return;
      const href = link.href || '';
      let parsed;
      try { parsed = new URL(href, window.location.origin); } catch (_) { return; }

      if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(parsed.hostname)) {
        push('whatsapp_click', { contact_method: 'whatsapp' });
      } else if (parsed.protocol === 'tel:') {
        push('phone_click', { contact_method: 'phone' });
      } else if (parsed.protocol === 'mailto:') {
        push('email_click', { contact_method: 'email' });
      } else if (parsed.protocol === 'https:' && parsed.origin === window.location.origin &&
        (link.hasAttribute('download') || /\.(pdf|docx?|xlsx?|pptx?|zip)$/i.test(parsed.pathname))) {
        push('atod_download_content', { file_extension: (parsed.pathname.match(/\.([a-z0-9]+)$/i) || [])[1] || 'other' });
      }
    }, true);

    // Measure actual first interaction with the registration form, not submission.
    if (isRegistration) {
      const form = document.getElementById('formContacto');
      if (form) {
        let started = false;
        function start(event) {
          if (started || !event.target || !event.target.matches('input:not([type=hidden]):not([type=submit]), select, textarea')) return;
          started = true;
          push('atod_registration_start', { form_name: 'inscripcion' });
          form.removeEventListener('input', start);
          form.removeEventListener('change', start);
        }
        form.addEventListener('input', start);
        form.addEventListener('change', start);
      }
    }

    // Keep submit attempts separate from generate_lead (only emitted after a successful POST).
    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function () {
        const formName = form.getAttribute('name') || form.id || 'unknown';
        push('form_start', { form_name: formName });
      });
    });

    // One scroll-depth signal per page, only after an actual scroll on a longer page.
    function scrollDepth() {
      const height = document.documentElement.scrollHeight;
      if (height <= window.innerHeight || (window.scrollY + window.innerHeight) / height < 0.75) return;
      push('atod_scroll_75', { percent_scrolled: 75 });
      window.removeEventListener('scroll', scrollDepth);
    }
    window.addEventListener('scroll', scrollDepth, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
