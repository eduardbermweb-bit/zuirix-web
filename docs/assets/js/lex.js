const NS = 'http://www.w3.org/2000/svg';
const anchors = [{ cx: 108, cy: 66, rx: 5, ry: 8.5 }, { cx: 132, cy: 66, rx: 5, ry: 8.5 }];
const expressions = {
  idle: { shape: 'oval', openness: 1, x: 0, y: 0, text: 'Lex está quieto.' },
  wake: { shape: 'oval', openness: 1, x: 0, y: 0, text: 'Lex despierta.' },
  surprised: { shape: 'oval', openness: 1.25, x: 0, y: 0, text: 'Lex está asombrado.' },
  happy: { shape: 'arc', openness: .8, x: 0, y: 0, text: 'Lex está alegre.' },
  polite: { shape: 'arc', openness: .56, x: 0, y: .2, text: 'Lex saluda con cortesía.' },
  thinking: { shape: 'oval', openness: .92, x: 2.1, y: -2.2, text: 'Lex está pensando.' },
  talking: { shape: 'oval', openness: .9, x: 0, y: 0, text: 'Lex está hablando.' },
  flying: { shape: 'oval', openness: .96, x: 1.75, y: 0, text: 'Lex vuela hacia la derecha.' },
  transform: { shape: 'line', openness: 0, x: 0, y: 0, text: 'Lex se transforma en el acento.' },
};

function drawEyes(group, expression, transformed) {
  group.replaceChildren();
  if (transformed) return;
  for (const eye of anchors) {
    const x = eye.cx + expression.x;
    const y = eye.cy + expression.y;
    let node;
    if (expression.shape === 'arc' || expression.shape === 'line') {
      node = document.createElementNS(NS, 'path');
      const d = expression.shape === 'arc'
        ? `M ${x-eye.rx} ${y+eye.ry*.12} Q ${x} ${y-eye.ry*.7} ${x+eye.rx} ${y+eye.ry*.12}`
        : `M ${x-eye.rx*.8} ${y} L ${x+eye.rx*.8} ${y}`;
      node.setAttribute('d', d); node.setAttribute('fill', 'none');
      node.setAttribute('stroke', '#0a0a0a'); node.setAttribute('stroke-width', '2.8');
      node.setAttribute('stroke-linecap', 'round');
    } else {
      node = document.createElementNS(NS, 'ellipse');
      node.setAttribute('cx', String(x)); node.setAttribute('cy', String(y));
      node.setAttribute('rx', String(eye.rx)); node.setAttribute('ry', String(eye.ry*expression.openness));
      node.setAttribute('fill', '#fff');
    }
    group.append(node);
  }
}

export function initializeLex(root = document) {
  const stage = root.querySelector('.lex-stage');
  if (!stage) return;
  const eyes = stage.querySelector('.lex-eyes');
  const art = stage.querySelector('.lex-artwork');
  const label = root.querySelector('#lex-state-label');
  const buttons = [...root.querySelectorAll('[data-lex-state]')];
  if (!eyes || !art || !label || buttons.length !== 9) throw new Error('El control de Lex no contiene los nueve estados aprobados.');
  function setState(state) {
    const expression = expressions[state];
    if (!expression) return;
    stage.classList.remove('is-animating');
    stage.dataset.state = state;
    drawEyes(eyes, expression, state === 'transform');
    label.textContent = expression.text;
    art.setAttribute('aria-label', expression.text);
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lexState === state)));
    if (state !== 'idle' && state !== 'transform' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(() => stage.classList.add('is-animating'));
    }
  }
  buttons.forEach((button) => button.addEventListener('click', () => setState(button.dataset.lexState)));
  drawEyes(eyes, expressions.idle, false);
  root.querySelector('.lex-buttons').hidden = false;
}
