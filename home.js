(() => {
  'use strict';

  const find = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const asset = name => '/media/' + name + '.webp';

  function select(buttons, index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  }

  function animate(...elements) {
    for (const element of elements) element.classList.remove('swap');
    // Restart the transition together after one layout pass.
    void elements[0].offsetWidth;
    for (const element of elements) element.classList.add('swap');
  }

  function setScreen(button, file, description) {
    const image = button.querySelector('img');
    button.setAttribute('aria-label', 'Enlarge ' + description);
    image.alt = description;
    image.src = asset(file);
  }

  // Keep the visitor's place in the school fair example while exploring other options.
  const choices = all('.choices button');
  const questions = [
    ['“Can you take it off', 'my pocket money?”'],
    ['“Is it pocket', 'money day?”'],
    ['“How much for', 'feeding the dog?”']
  ];
  const fair = [
    ['ava-balance', 'Ava has $56.50', 'On your phone, start with + Entry beside Ava’s balance.', 'See the $3 entry →'],
    ['school-fair', 'Record the $3 purchase', 'Choose Money Out, enter $3 and “School fair”, then tap Save.', 'See what’s left →'],
    ['ava-history', 'Ava has $53.50 left', 'The $3 is in her history. You both know what’s left.', 'Try again ↺']
  ];
  let fairIndex = 0;

  function showEntry(index) {
    fairIndex = index;
    const [file, title, tip, action] = fair[index];
    setScreen(find('.entry'), file, title + ' — ' + tip);
    find('#instruction').textContent = title;
    find('#tip').textContent = tip;
    find('#advance').textContent = action;
    all('.progress i').forEach((dot, i) => dot.classList.toggle('on', i === index));
    animate(find('.entry'), find('.guide'));
  }

  function showActivity(index) {
    select(choices, index);
    const [first, last] = questions[index];
    const emphasis = document.createElement('em');
    emphasis.textContent = last;
    find('#how h2').replaceChildren(first, document.createElement('br'), ' ', emphasis);
    find('.easy').dataset.view = index;
    all('.parentCopy article').forEach((article, i) => article.hidden = i !== index);
    find('.ticket').hidden = find('.guide').hidden = find('#advance').hidden = index !== 0;
    const illustration = find('.activity');
    illustration.hidden = index === 0;
    if (index === 0) return showEntry(fairIndex);

    const [file, alt, art] = index === 1
      ? ['weekly-allowance', 'Ava’s weekly allowance in her transaction history', 'calendar']
      : ['parent-jobs', 'Parent Jobs with direct Pay buttons', 'dish'];
    setScreen(find('.entry'), file, alt);
    illustration.src = asset(art);
    animate(find('.entry'), illustration);
  }

  choices.forEach((button, index) => button.onclick = () => showActivity(index));
  find('#advance').onclick = () => showEntry((fairIndex + 1) % fair.length);
  showEntry(0);

  // The mobile caption and desktop controls use the same four steps.
  const steps = all('.steps button');
  const jobs = [
    ['kids-jobs', 'Kids View with Water the garden available for $2', 'can', 'Leo’s balance', '$86.01', 'See the parent view →'],
    ['job-claims', 'Parent view with Ava and Leo’s separate claims', 'coin', 'Awaiting approval', '$86.01', 'Approve Leo’s $2 job →'],
    ['leo-history', 'Leo’s updated balance and the $2 garden job in his recent transactions', 'coin', 'After approval', '$88.01', 'Check the wishlist →'],
    ['wishlist', 'Leo’s wishlist with the $87 skateboard ready to buy', 'board', 'Leo’s balance', '$88.01', 'Start again ↺']
  ];

  function showJob(index) {
    select(steps, index);
    const [file, alt, art, caption, balance, next] = jobs[index];
    const label = steps[index].querySelector('span');
    find('.scene').dataset.step = index;
    find('#jobRole').textContent = index === 1 ? 'Parent view' : 'Leo’s Kids View';
    find('#stepIndex').textContent = (index + 1) + ' of ' + steps.length;
    find('#stepName').textContent = label.firstChild.textContent;
    find('#stepText').textContent = label.querySelector('small').textContent;
    setScreen(find('.demo'), file, alt);
    find('.changing').src = asset(art);
    find('#caption').textContent = caption;
    find('#amount').textContent = balance;
    find('#next').textContent = next;
    find('#next').onclick = () => showJob((index + 1) % steps.length);
    animate(find('.demo'), find('.changing'), find('.answer'));
  }

  steps.forEach((button, index) => button.onclick = () => showJob(index));
  showJob(0);

  const children = all('.kids button');
  const examples = [
    ['Leo', 'leo-ipad', 'balance and wishlist', 'board'],
    ['Mia', 'mia-ipad', 'birthday money', 'cake']
  ];
  children.forEach((button, index) => {
    button.onclick = () => {
      const [name, file, description, art] = examples[index];
      select(children, index);
      all('.examples article').forEach((article, i) => article.hidden = i !== index);
      const role = name + '’s Kids View';
      setScreen(find('.tablet'), file, role + ' on iPad showing ' + (index ? 'her ' : 'his ') + description);
      find('#padRole').textContent = role;
      find('.keepsake').src = asset(art);
      animate(find('.tablet'), find('.keepsake'));
    };
  });

  const photo = find('#photo');
  const figure = photo.querySelector('figure');
  const shot = new Image();
  figure.append(shot);

  function zoom(on) {
    figure.classList.toggle('big', on);
    find('#size').textContent = on ? 'Zoom out' : 'Zoom in';
    figure.scrollTop = 0;
    figure.scrollLeft = on && !shot.classList.contains('land')
      ? (figure.scrollWidth - figure.clientWidth) / 2 : 0;
  }

  function expand(button) {
    const image = button.querySelector('img');
    if (!photo.showModal) return window.open(image.src, '_blank', 'noopener');
    shot.src = image.src;
    shot.alt = image.alt;
    shot.classList.toggle('land', button.classList.contains('tablet'));
    photo.showModal();
    zoom(false);
  }

  all('[data-large]').forEach(button => button.onclick = () => expand(button));
  find('[data-zoom]').onclick = () => expand(find('.demo'));
  find('[data-pad]').onclick = () => expand(find('.tablet'));
  find('[data-entry]').onclick = () => expand(find('.entry'));
  find('#size').onclick = figure.onclick = () => zoom(!figure.classList.contains('big'));
  find('.dismiss').onclick = () => photo.close();

  // Do not request either film or its poster until the visitor asks to watch.
  const movie = find('#movie');
  const video = movie.querySelector('video');
  find('#play').onclick = () => {
    const wide = matchMedia('(min-width:781px) and (min-aspect-ratio:1/1)').matches;
    const path = wide ? '/media/familypocket-wide.mp4' : '/media/familypocket.mp4';
    if (!movie.showModal) return window.open(path, '_blank', 'noopener');
    video.classList.toggle('wide', wide);
    video.poster = asset(wide ? 'poster-wide' : 'poster');
    if (video.getAttribute('src') !== path) video.src = path;
    find('#file').href = path;
    movie.showModal();
    video.play().catch(() => { /* Native controls and the direct link stay available. */ });
  };
  find('#close').onclick = () => movie.close();
  movie.onclose = () => { if (!movie.open) video.pause(); };

  const download = find('#download');
  find('.download-links').append(find('.intro .stores').cloneNode(true));
  find('.get').addEventListener('click', event => {
    if (!download.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    download.showModal();
  });
  find('.close-download').onclick = () => download.close();
  find('.download-body > a').onclick = () => download.close();
  for (const dialog of [download, movie, photo]) {
    dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  }

  function deepLink() {
    const hash = location.hash;
    if (['#how', '#balances', '#allowance', '#jobs'].includes(hash)) {
      fairIndex = 0;
      showActivity(hash === '#allowance' ? 1 : hash === '#jobs' ? 2 : 0);
      if (hash !== '#how') find('#how').scrollIntoView({ behavior: 'instant' });
    }
    if (hash === '#wishlist') showJob(3);
    if (hash === '#privacy') find('#privacy').open = true;
  }
  all('a[href="#how"]').forEach(link => link.onclick = () => {
    if (location.hash === '#how') deepLink();
  });
  window.addEventListener('hashchange', deepLink);
  deepLink();
})();
