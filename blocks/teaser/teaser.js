export default function decorate(block) {
  const rows = [...block.children];
  const imageRow = rows[0];
  const contentRow = rows[1];

  if (imageRow) {
    imageRow.classList.add('teaser-image');
  }

  if (contentRow) {
    contentRow.classList.add('teaser-content');

    const link = contentRow.querySelector('a');
     if (link) {
      link.classList.add('teaser-button');
    }
  }
}