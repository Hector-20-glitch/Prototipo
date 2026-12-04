const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
document.querySelectorAll('.add-cart').forEach(button => {
  button.addEventListener('click', () => {
    const label = button.closest('.product-card').querySelector('h3').textContent;
    showToast(`${label} se agregó al carrito`);
    const cart = document.querySelector('.user-actions a:last-child span');
    if (cart) {
      const count = Number(cart.textContent.match(/\d+/)?.[0] || 0) + 1;
      cart.textContent = `Carrito (${count})`;
    }
  });
});
document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked');
    button.textContent = button.classList.contains('liked') ? '♥' : '♡';
    button.style.color = button.classList.contains('liked') ? '#6845ed' : '';
  });
});
document.querySelector('.menu-toggle').addEventListener('click', () => {
  showToast('Usa las categorías para explorar los productos');
});
document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletter-message').textContent = '¡Gracias! Tu correo quedó registrado.';
  event.target.reset();
});
