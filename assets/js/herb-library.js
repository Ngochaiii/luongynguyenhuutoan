const herbSearch = document.querySelector('#herb-search');
if (herbSearch) {
  const normalizeName = name => name.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim().replace(/\s+/g, ' ');
  const groups = [...document.querySelectorAll('.herb-group')].map(group => ({
    group,
    letter: document.querySelector('.herb-letters a[href="#' + group.id + '"]'),
    items: [...group.querySelectorAll('li')].map(item => [item, normalizeName(item.textContent)])
  }));
  herbSearch.addEventListener('input', () => {
    const query = normalizeName(herbSearch.value);
    let count = 0;
    for (const {group, letter, items} of groups) {
      const before = count;
      for (const [item, name] of items) {
        item.hidden = !name.includes(query);
        if (!item.hidden) count++;
      }
      group.hidden = letter.hidden = count === before;
    }
    document.querySelector('#herb-count').textContent = count
      ? count.toLocaleString('vi-VN') + ' bài viết'
      : 'Không tìm thấy vị thuốc. Bạn thử nhập tên ngắn hơn nhé.';
  });
}

const herbToc = document.querySelector('.herb-toc');
if (herbToc) {
  const headings = [...document.querySelectorAll('.herbal-article h2')]
    .filter(heading => heading.textContent.trim());
  if (headings.length > 1) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Mục lục bài viết';
    details.append(summary);
    headings.forEach((heading, index) => {
      if (!heading.id) heading.id = 'muc-duoc-lieu-' + (index + 1);
      const link = document.createElement('a');
      link.href = '#' + encodeURIComponent(heading.id);
      link.textContent = heading.textContent.trim();
      details.append(link);
    });
    herbToc.append(details);
    herbToc.hidden = false;
  }
}
