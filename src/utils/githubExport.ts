import JSZip from 'jszip';

export function isEditorEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  if (import.meta.env.DEV) return true;
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.includes('ais-dev-')
  );
}

export async function downloadGitHubPagesZip(): Promise<void> {
  const res = await fetch('./luceafarul-google-sites.html', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Nu am putut încărca fișierul de export.');
  }

  const html = await res.text();

  // Safety guarantee: ensure no editor-only button ever slips into the exported index.html
  if (html.includes('Actualizare GitHub (ZIP)')) {
    throw new Error('Fișierul exportat nu trebuie să conțină butonul de editor.');
  }

  // Verify all embedded images are present so GitHub Pages never misses an asset folder
  const embeddedImages = html.match(/data:image\/[a-zA-Z0-9+.-]+;base64,[A-Za-z0-9+/=]{100,}/g) || [];
  if (embeddedImages.length < 7) {
    throw new Error('Nu au fost găsite toate imaginile integrate în fișierul de export.');
  }

  const zip = new JSZip();
  zip.file('.nojekyll', '');
  zip.file('index.html', html);

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'luceafarul-github-pages.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
