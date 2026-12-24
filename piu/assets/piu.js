const answers = document.querySelector('.answers');
const board = document.querySelector('.board');
const cells = board.querySelectorAll('i');
const feedback = document.querySelector('.feedback');
answers.hidden = false;
answers.addEventListener('click', event => {
  const option = event.target.closest('button');
  if (!option) return;
  const word = option.textContent;
  const solved = option.hasAttribute('data-correct');
  cells.forEach((cell, index) => { cell.textContent = word[index]; });
  board.classList.toggle('solved', solved);
  for (const button of answers.children) {
    button.classList.toggle('selected', button === option);
  }
  feedback.textContent = solved
    ? 'Acertou! O M de FOME também é o M de ' + word + '.'
    : word + ' não é a resposta. Tente outra palavra.';
});

const photos = document.querySelector('#fotos');
const controls = document.querySelector('.controls');
const [previous, next] = controls.children;
function updateGallery() {
  previous.disabled = photos.scrollLeft < 1;
  next.disabled = photos.scrollWidth - photos.clientWidth - photos.scrollLeft < 1;
  controls.hidden = previous.disabled && next.disabled;
}
function move(direction) {
  const step = photos.children[1].offsetLeft - photos.children[0].offsetLeft;
  photos.scrollBy({ left: direction * step });
}
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
photos.addEventListener('scroll', updateGallery);
window.addEventListener('resize', updateGallery);
updateGallery();
