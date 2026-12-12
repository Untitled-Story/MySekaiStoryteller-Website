import type { Platform } from './i18n'

export const REPO = 'Untitled-Story/MySekaiStoryteller'
export const RELEASES_URL = `https://github.com/${REPO}/releases`

/** Public GitHub download proxy for networks where github.com is slow. Third-party: swap it here if it goes away. */
const MIRROR_PREFIX = 'https://gh-proxy.com/'

export function mirrorUrl(url: string): string {
  return `${MIRROR_PREFIX}${url}`
}

export interface ReleaseAsset {
  name: string
  url: string
  size: number
  platform: Platform | null
}

export interface Release {
  tag: string
  url: string
  publishedAt: string
  prerelease: boolean
  assets: ReleaseAsset[]
}

export interface Releases {
  stable: Release | null
  preview: Release | null
}

interface ApiAsset {
  name: string
  browser_download_url: string
  size: number
}

interface ApiRelease {
  tag_name: string
  html_url: string
  published_at: string | null
  prerelease: boolean
  draft: boolean
  assets: ApiAsset[]
}

function platformOf(name: string): Platform | null {
  const n: string = name.toLowerCase()
  if (n.endsWith('.apk')) return 'android'
  if (n.endsWith('.dmg')) return 'macos'
  if (n.endsWith('.exe') || n.endsWith('.msi')) return 'windows'
  if (n.endsWith('.appimage') || n.endsWith('.deb') || n.endsWith('.rpm')) return 'linux'
  return null
}

function toRelease(r: ApiRelease): Release {
  return {
    tag: r.tag_name,
    url: r.html_url,
    publishedAt: r.published_at ?? '',
    prerelease: r.prerelease,
    assets: r.assets.map(
      (a: ApiAsset): ReleaseAsset => ({
        name: a.name,
        url: a.browser_download_url,
        size: a.size,
        platform: platformOf(a.name)
      })
    )
  }
}

/** The API lists releases newest first; the preview is shown only if it is newer than the stable. */
export async function fetchReleases(signal: AbortSignal): Promise<Releases> {
  const res: Response = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' }
  })
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  const all: Release[] = ((await res.json()) as ApiRelease[])
    .filter((r: ApiRelease): boolean => !r.draft)
    .map(toRelease)
  const stable: Release | null = all.find((r: Release): boolean => !r.prerelease) ?? null
  const preview: Release | null = all.find((r: Release): boolean => r.prerelease) ?? null
  const previewIsNewer: boolean =
    preview !== null && (stable === null || preview.publishedAt > stable.publishedAt)
  return { stable, preview: previewIsNewer ? preview : null }
}

export function detectPlatform(): Platform | null {
  const ua: string = navigator.userAgent.toLowerCase()
  if (ua.includes('android')) return 'android'
  if (ua.includes('iphone') || ua.includes('ipad')) return null
  if (ua.includes('mac')) return 'macos'
  if (ua.includes('win')) return 'windows'
  if (ua.includes('linux')) return 'linux'
  return null
}

export function formatSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
