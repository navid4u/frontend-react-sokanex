export const safeExternalUrl = (value) => {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.toString() : null } catch { return null }
}
export const embedUrl = (value) => {
  const safe = safeExternalUrl(value); if (!safe) return null
  const url = new URL(safe)
  if (url.hostname.includes('aparat.com')) { const match = url.pathname.match(/\/(?:v|video\/video\/embed\/videohash)\/([^/?]+)/); return match ? `https://www.aparat.com/video/video/embed/videohash/${match[1]}/vt/frame` : safe.includes('/embed/') ? safe : null }
  if (url.hostname.includes('youtube.com') || url.hostname === 'youtu.be') { const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v'); return id ? `https://www.youtube.com/embed/${id}` : null }
  return null
}
