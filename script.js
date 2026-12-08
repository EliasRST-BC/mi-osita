const hearts = document.querySelector('#hearts');
for (let i = 0; i < 24; i++) {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = i % 3 === 0 ? '♡' : '♥';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${14 + Math.random() * 30}px`;
  heart.style.animationDuration = `${8 + Math.random() * 12}s`;
  heart.style.animationDelay = `${-Math.random() * 20}s`;
  hearts.appendChild(heart);
}
const button = document.querySelector('#love');
const surprise = document.querySelector('#surprise');
button.addEventListener('click', () => {
  surprise.hidden = !surprise.hidden;
  button.setAttribute('aria-expanded', String(!surprise.hidden));
  button.textContent = surprise.hidden ? 'Presiona aquí, mi amor ♥' : 'Te amo muchísimo ♥';
});
