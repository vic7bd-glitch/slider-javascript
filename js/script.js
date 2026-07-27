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


//LOGICA PARA EL SWITCH BACKGROUND


const toggleBtn = document.getElementById('toggle-btn');
const statusText = document.getElementById('toggle-status');

// 1. Restaurar estado al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const savedState = localStorage.getItem('themeState');

  if (savedState === 'ON') {
    document.body.classList.add('mode-on');
    if (toggleBtn) toggleBtn.classList.add('active');
    if (statusText) statusText.textContent = 'ON';
  } else {
    document.body.classList.remove('mode-on');
    if (toggleBtn) toggleBtn.classList.remove('active');
    if (statusText) statusText.textContent = 'OFF';
  }
});

// 2. Evento al hacer clic en el switch deslizador
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    toggleBtn.classList.toggle('active');
    const isOn = document.body.classList.toggle('mode-on');
    const currentState = isOn ? 'ON' : 'OFF';

    if (statusText) statusText.textContent = currentState;
    localStorage.setItem('themeState', currentState);
  });
}