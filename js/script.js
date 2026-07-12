document.addEventListener('DOMContentLoaded', () => {
  // Seleccionamos tanto al contenedor como a la tarjeta interna
  const contenedor = document.querySelector('.contenedor-movimiento');
  const tarjeta = document.querySelector('.tarjeta');
  const boton = document.querySelector('.pausar-reproducir');

  // Cambiamos la validación para asegurar que ambos elementos existan
  if (!contenedor || !tarjeta || !boton) return;

  // Verificamos el estado basándonos en el contenedor principal
  const isPaused = () => getComputedStyle(contenedor).animationPlayState === 'paused';

  const updateButton = (paused) => {
    boton.textContent = paused ? '▶' : '||';
    boton.setAttribute('aria-pressed', String(paused));
    boton.setAttribute('aria-label', paused ? 'Reanudar reproducción' : 'Pausar reproducción');
  };

  boton.addEventListener('click', () => {
    const paused = !isPaused();
    const state = paused ? 'paused' : 'running';
    
    // DETENEMOS TODO AL MISMO TIEMPO:
    contenedor.style.animationPlayState = state; // Pausa traslado horizontal y sombra
    tarjeta.style.animationPlayState = state;    // Pausa la rotación, el cambio de forma y el degradado
    
    updateButton(paused);
  });

  boton.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.key === ' ') {
      e.preventDefault();
      boton.click();
    }
  });

  // Initialize
  updateButton(false);
});