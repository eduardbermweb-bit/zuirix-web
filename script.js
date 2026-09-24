document.getElementById('year').textContent = new Date().getFullYear();

/* ---- PARALLAX del encabezado (se desactiva si el usuario prefiere menos movimiento) ---- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroBg = document.querySelector('.hero-bg');
const heroLogo = document.querySelector('.logo-hero');

if (!reduceMotion && heroBg) {
  let ticking = false;
  function applyParallax(){
    const y = window.scrollY;
    heroBg.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    if (heroLogo) heroLogo.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(applyParallax); ticking = true; }
  }, { passive: true });
}

/* ---- PORTAFOLIO: edita este arreglo para agregar/quitar demos ---- */
const demos = [
  { nombre: "La Cocina de Marta", categoria: "Restaurante · Demo", color: "#FF4436" },
  { nombre: "Estudio Raíz", categoria: "Emprendimiento · Demo", color: "#0A0A0A" },
  { nombre: "Panadería Trigo", categoria: "Microempresa · Demo", color: "#6B6B6B" },
];

const grid = document.getElementById('portfolio-grid');
demos.forEach(d => {
  const a = document.createElement('a');
  a.className = 'demo-card';
  a.href = '#contacto';
  a.innerHTML = `
    <div class="demo-thumb" style="background:${d.color}">${d.nombre}</div>
    <div class="demo-body">
      <div class="cat">${d.categoria}</div>
      <h3>${d.nombre}</h3>
    </div>`;
  grid.appendChild(a);
});
const empty = document.createElement('div');
empty.className = 'demo-empty';
empty.textContent = 'Próximamente: más proyectos reales aquí.';
grid.appendChild(empty);

/* ---- FORMULARIO DE CONTACTO (sin backend: abre tu correo con el mensaje listo) ---- */
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  try{
    const nombre = document.getElementById('nombre').value;
    const negocio = document.getElementById('negocio').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;
    const body = `Nombre: ${nombre}\nNegocio: ${negocio}\nContacto: ${email}\n\n${mensaje}`;
    window.location.href = `mailto:hola@zuirix.com?subject=${encodeURIComponent('Nuevo proyecto - ' + (negocio || nombre))}&body=${encodeURIComponent(body)}`;
    document.getElementById('form-status').textContent = 'Se abrió tu app de correo con el mensaje listo para enviar.';
  }catch(err){
    document.getElementById('form-status').textContent = 'Escríbeme directo a hola@zuirix.com.';
  }
});
