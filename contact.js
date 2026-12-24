const form = document.getElementById('contact-form');
const status = document.getElementById('contact-status');
const button = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = form.dataset.msgSending;

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message);

    form.reset();
    status.textContent = form.dataset.msgSuccess;
  } catch {
    status.textContent = form.dataset.msgError;
  } finally {
    button.disabled = false;
  }
});
