// Provider handling adapted from as-folio's VideoEmbed component (MIT).
export function resolveVideo(src: string): { kind: 'embed' | 'file' | 'link'; url: string } {
  const url = new URL(src, 'https://chahalritu.github.io');
  const host = url.hostname;
  const segments = url.pathname.split('/').filter(Boolean);

  const youtubeHosts = [
    'youtube.com',
    'www.youtube.com',
    'm.youtube.com',
    'www.youtube-nocookie.com',
  ];
  if (host === 'youtu.be' || youtubeHosts.includes(host)) {
    const id = host === 'youtu.be' ? segments[0] : (url.searchParams.get('v') ?? segments[1]);
    if (id && /^[\w-]{11}$/.test(id)) {
      return { kind: 'embed', url: `https://www.youtube-nocookie.com/embed/${id}` };
    }
  }

  if (['vimeo.com', 'www.vimeo.com', 'player.vimeo.com'].includes(host)) {
    const match = url.pathname.match(/^\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?\/?$/i);
    if (match) {
      const player = new URL(`https://player.vimeo.com/video/${match[1]}`);
      const hash = url.searchParams.get('h') ?? match[2];
      if (hash) player.searchParams.set('h', hash);
      return { kind: 'embed', url: player.href };
    }
  }

  return { kind: /\.(mp4|webm|ogv)$/i.test(url.pathname) ? 'file' : 'link', url: src };
}
