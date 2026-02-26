/**
 * Smoothly scrolls the page to the element with the given id.
 * @param {string} id - The id of the target element
 */
export function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
