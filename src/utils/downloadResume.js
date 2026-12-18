/**
 * Triggers a reliable client-side download for the bundled resume PDF.
 * Uses a Blob download over HTTP(S) so browsers download the file directly
 * instead of navigating or previewing inline, and falls back to native
 * <a download> behavior on file:// URLs.
 */
export function handleResumeDownload(e, url, filename = 'Mariya_Bhuriyaseth_Resume.pdf') {
  if (!url || typeof window === 'undefined' || window.location.protocol === 'file:') {
    return;
  }

  e.preventDefault();

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to fetch resume (${response.status})`);
      }
      return response.blob();
    })
    .then((blob) => {
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    })
    .catch(() => {
      const fallback = document.createElement('a');
      fallback.href = url;
      fallback.download = filename;
      document.body.appendChild(fallback);
      fallback.click();
      fallback.remove();
    });
}
