const controls = document.querySelector('[data-controls]');
if (controls) {
  controls.hidden = false;
  const entries = [...document.querySelectorAll('[data-entry]')],
    choices = {};
  const search = controls.querySelector('input[type="search"]'),
    buttons = [...controls.querySelectorAll('[data-filter]')];
  function update() {
    const query = (search?.value || '').trim().toLocaleLowerCase();
    let count = 0;
    for (const entry of entries) {
      entry.hidden = !(
        entry.textContent.toLocaleLowerCase().includes(query) &&
        Object.entries(choices).every(
          ([group, value]) =>
            value === 'all' ||
            (entry.dataset[group] || '').split('|').includes(value),
        )
      );
      if (!entry.hidden) count++;
    }
    for (const group of document.querySelectorAll('[data-entry-group]'))
      group.hidden = ![...group.querySelectorAll('[data-entry]')].some(
        (e) => !e.hidden,
      );
    const result = document.querySelector('[data-results]');
    if (result)
      result.textContent = count + ' ' + (count === 1 ? 'entry' : 'entries');
    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = count > 0;
  }
  for (const button of buttons)
    button.addEventListener('click', () => {
      const group = button.dataset.group;
      choices[group] = button.dataset.filter;
      for (const other of buttons.filter((b) => b.dataset.group === group))
        other.setAttribute('aria-pressed', String(button === other));
      update();
    });
  search?.addEventListener('input', update);
  update();
}
