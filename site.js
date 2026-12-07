// Menu filters
const filters = document.querySelectorAll('.menu-category');
const cards = document.querySelectorAll('#cupcake-results article');
const classics = new Set(['Salted Caramel', 'Carrot Cake', 'Chocolate Ganache', 'Vanilla Bean']);

for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.textContent.trim();
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    document.querySelector('.menu-content').dataset.all = String(category === 'All');
    let count = 0;
    for (const card of cards) {
      const isClassic = classics.has(card.querySelector('h3').textContent.trim());
      card.hidden = category !== 'All' && (category === 'Classics' ? !isClassic : isClassic);
      if (!card.hidden) count++;
    }
    document.querySelector('.menu-content [role="status"]').textContent = `${count} cupcakes shown`;
  });
}

// Contact form: validate locally; never send or store a message.
const form = document.querySelector('#contact-form');
if (form) {
  const { name, subject } = form.elements;
  const topics = [...document.querySelectorAll('.contact-topic')];
  const topicKeys = ['general', 'custom-order', 'partnership'];
  const status = document.querySelector('#message-status');
  const previewNote = status.textContent;
  function chooseTopic(button) {
    subject.value = button.firstElementChild.textContent.trim();
    status.textContent = previewNote;
  }
  topics.forEach(button => button.addEventListener('click', () => {
    chooseTopic(button);
    subject.focus();
  }));
  document.querySelector('.contact-intro button').addEventListener('click', () => name.focus());
  form.addEventListener('input', () => { status.textContent = previewNote; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Form checked. Your message was not sent or saved.';
  });
  form.querySelector('[type="submit"]').disabled = false;
  const topic = new URLSearchParams(location.search).get('topic');
  const selected = topics[topicKeys.indexOf(topic)];
  if (selected) {
    chooseTopic(selected);
    name.focus();
  }
}
