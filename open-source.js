const author = 'aryansirohi2121-coder';
const list = document.querySelector('#contribution-list');
const count = document.querySelector('#contribution-count');
const template = document.querySelector('#contribution-card');
const dateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

function addFact(facts, label, value) {
  const group = document.createElement('div');
  const term = document.createElement('dt');
  const definition = document.createElement('dd');
  term.textContent = label;
  definition.append(value);
  group.append(term, definition);
  facts.append(group);
}

function addAction(actions, label, url, primary = false) {
  const link = document.createElement('a');
  link.className = primary ? 'button primary' : 'button';
  link.textContent = label;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  actions.append(link);
}

function makeCard(pr) {
  const card = template.content.cloneNode(true);
  const button = card.querySelector('.contribution-toggle');
  const panel = card.querySelector('.contribution-panel');
  const key = [pr.repository, pr.number].join('/');
  const url = 'https://github.com/' + pr.repository;
  button.id = 'pr/' + key;
  panel.id = 'details/' + key;
  button.setAttribute('aria-controls', panel.id);
  card.querySelector('.contribution-title').textContent = pr.title;
  card.querySelector('.contribution-repo').textContent = pr.repository;
  card.querySelector('.contribution-number').textContent = '#' + pr.number;

  const facts = card.querySelector('.contribution-facts');
  const personal = pr.repository.split('/')[0].toLowerCase() === author;
  addFact(facts, 'Repository', pr.repository);
  addFact(facts, 'Contribution type', personal ? 'Personal repository' : 'External repository');
  if (pr.issue) addFact(facts, 'Original issue', '#' + pr.issue);
  addFact(facts, 'Pull request', '#' + pr.number);
  const time = document.createElement('time');
  time.dateTime = pr.mergedAt;
  time.textContent = dateFormat.format(new Date(pr.mergedAt));
  addFact(facts, 'Merged date', time);

  const description = card.querySelector('.contribution-description');
  const sections = [
    ['The Problem', pr.problem],
    ['My Solution', pr.solution],
    ['Impact', pr.impact],
    ['Technologies and skills', pr.skills?.join(', ')],
  ];
  for (const [label, content] of sections) {
    if (!content) continue;
    const section = document.createElement('div');
    const heading = document.createElement('h4');
    const copy = document.createElement('p');
    heading.textContent = label;
    copy.textContent = content;
    section.append(heading, copy);
    description.append(section);
  }

  const actions = card.querySelector('.contribution-actions');
  addAction(actions, 'View Merged PR', url + '/pull/' + pr.number, true);
  if (pr.issue) addAction(actions, 'View Original Issue', url + '/issues/' + pr.issue);
  return card;
}

function setExpanded(button, expanded) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  if (!expanded && panel.contains(document.activeElement)) button.focus();
  panel.inert = !expanded;
  button.setAttribute('aria-expanded', String(expanded));
}

let expandedButton = null;
list.addEventListener('click', event => {
  const button = event.target.closest('.contribution-toggle');
  if (!button) return;

  const shouldExpand = button !== expandedButton;
  if (expandedButton) setExpanded(expandedButton, false);
  expandedButton = shouldExpand ? button : null;
  if (expandedButton) setExpanded(expandedButton, true);
});

function readContributions(data) {
  if (!Array.isArray(data)) throw new Error('Invalid contribution data');
  return data.filter(pr => pr && typeof pr.repository === 'string' &&
    /^[\w.-]+\/[\w.-]+$/.test(pr.repository) && typeof pr.title === 'string' &&
    pr.title.trim() && Number.isSafeInteger(pr.number) && pr.number > 0 &&
    typeof pr.mergedAt === 'string' && Number.isFinite(Date.parse(pr.mergedAt)) &&
    (pr.issue == null || (Number.isSafeInteger(pr.issue) && pr.issue > 0)) &&
    (pr.skills == null || Array.isArray(pr.skills)));
}

function readSnapshot() {
  return readContributions(JSON.parse(document.querySelector('#contributions-fallback').textContent));
}

async function loadContributions() {
  if (location.protocol === 'file:') return readSnapshot();

  try {
    const response = await fetch('contributions.json');
    if (!response.ok) throw new Error('Contribution data unavailable');
    return readContributions(await response.json());
  } catch {
    return readSnapshot();
  }
}

loadContributions().then(contributions => {
  list.replaceChildren(...contributions.map(makeCard));
  observeScrollReveals([...list.children], 'contribution');
  const total = contributions.length;
  count.textContent = total + (total === 1 ? ' merged pull request' : ' merged pull requests');
});
