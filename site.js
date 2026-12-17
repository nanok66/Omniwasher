// Sends Google Analytics events when a visitor taps the phone number or an email link.
// A submitted quote form sends "generate_lead" from thanks.html.
// In GA4, mark phone_click, email_click and generate_lead as key events (conversions).
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
  if (!a || typeof gtag !== 'function') return;
  gtag('event', a.href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click',
       { link_url: a.href.split('?')[0], page_path: location.pathname });
});
