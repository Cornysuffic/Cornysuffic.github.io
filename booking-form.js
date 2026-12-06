(function () {
  const form = document.getElementById('booking-form');
  const status = document.getElementById('form-status');
  const btn = document.getElementById('submit-btn');
 
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    
    status.textContent = '';
    status.className = 'form-status';
    btn.disabled = true;
    btn.textContent = 'Sending…';
 
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
 
      if (res.ok) {
        form.reset();
        status.textContent = "Thanks — I'll get back to you soon.";
        status.classList.add('ok');
      } else {
        throw new Error('Request failed');
      }
    } catch (err) {
      status.textContent = 'Something went wrong sending that. Please email contact@scottishtutors.co.uk directly.';
      status.classList.add('error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send enquiry';
    }
  });
})();

const el = document.getElementById("question");
katex.render("\\f\\relax{x} = 25x^2 + 10x + 4 ", /* element */ {"displayMode":true,"leqno":false,"fleqn":false,"throwOnError":true,"errorColor":"#cc0000","strict":"warn","output":"htmlAndMathml","trust":false,"macros":{"\\f":"#1f(#2)"}});

renderMathInElement(el, {
  delimiters: [{ left: "\\(", right: "\\)", display: false }]
});