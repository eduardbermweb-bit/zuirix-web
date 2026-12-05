const stage = document.getElementById('birth-stage');
const button = document.getElementById('birth-button');

if (stage && button) {
  button.addEventListener('click', () => {
    stage.classList.remove('play');
    void stage.offsetWidth;
    stage.classList.add('play');
    button.textContent = 'Reiniciar nacimiento';
  });
}
