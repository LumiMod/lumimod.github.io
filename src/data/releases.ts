export interface ReleaseInfo {
  tag: string | null;
  url: string;
}

export interface LumiModReleases {
  luminol: ReleaseInfo;
  lumixTool: ReleaseInfo;
}

async function fetchRepoRelease(repo: string, fallbackTag: string | null): Promise<ReleaseInfo> {
  const fallbackUrl = `https://github.com/LumiMod/${repo}/releases`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'lumimod-web-builder',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const tryFetch = async (endpoint: string) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const res = await fetch(endpoint, { headers, signal: controller.signal });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  };

  const latest = await tryFetch(`https://api.github.com/repos/LumiMod/${repo}/releases/latest`);
  if (latest?.tag_name) {
    return { tag: String(latest.tag_name), url: String(latest.html_url || fallbackUrl) };
  }

  const list = await tryFetch(`https://api.github.com/repos/LumiMod/${repo}/releases?per_page=1`);
  if (Array.isArray(list) && list[0]?.tag_name) {
    return { tag: String(list[0].tag_name), url: String(list[0].html_url || fallbackUrl) };
  }

  return { tag: fallbackTag, url: fallbackUrl };
}

let cachedPromise: Promise<LumiModReleases> | null = null;

export function getLatestReleases(): Promise<LumiModReleases> {
  if (!cachedPromise) {
    cachedPromise = Promise.all([
      fetchRepoRelease('Luminol', null),
      fetchRepoRelease('LumixTool', 'v0.5.1'),
    ]).then(([luminol, lumixTool]) => ({ luminol, lumixTool }));
  }
  return cachedPromise;
}
