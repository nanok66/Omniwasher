// Sends Google Analytics events when a visitor taps the phone number or an email link.
// In GA4, mark phone_click, email_click and quote_email_click as key events (conversions).
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
  if (!a || typeof gtag !== 'function') return;
  var name = a.href.indexOf('tel:') === 0 ? 'phone_click'
           : (a.getAttribute('data-lead') === 'quote' ? 'quote_email_click' : 'email_click');
  gtag('event', name, { link_url: a.href.split('?')[0], page_path: location.pathname });
});
