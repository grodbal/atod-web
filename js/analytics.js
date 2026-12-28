/* ATOD measurement layer.
 * Google Analytics 4 and Google Ads are configured in Google Tag Manager.
 * This file only publishes privacy-safe events to dataLayer.
 */
(function () {
  window.dataLayer = window.dataLayer || [];

  function push(event, params) {
    window.dataLayer.push({
      event,
      page_location: window.location.href,
      page_path: window.location.pathname,
      page_title: document.title,
      ...params
    });
  }

  function getUtmParams() {
    const params = new URLSearchParams(window.location.search);
    return ['source', 'medium', 'campaign', 'content', 'term'].reduce((result, key) => {
      const value = params.get(`utm_${key}`);
      if (value) result[`utm_${key}`] = value;
      return result;
    }, {});
  }

  window.atodTrack = push;

  document.addEventListener('DOMContentLoaded', function () {
    push('page_view_atod', getUtmParams());

    document.addEventListener('click', function (event) {
      const link = event.target.closest('a[href]');
      if (!link) return;

      const href = link.href || '';
      const linkText = (link.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 120);

      if (/wa\.me\//i.test(href)) {
        push('whatsapp_click', {
          link_text: linkText,
          link_url: href,
          page_type: document.body.dataset.pageType || ''
        });
      } else if (/^tel:/i.test(href)) {
        push('phone_click', { link_text: linkText, link_url: href });
      } else if (/^mailto:/i.test(href)) {
        push('email_click', { link_text: linkText });
      }
    });

    document.querySelectorAll('form').forEach(function (form) {
      form.addEventListener('submit', function () {
        const formName = form.getAttribute('name') || form.id || 'unknown';
        push('form_start', { form_name: formName });
      });
    });
  });
})();
