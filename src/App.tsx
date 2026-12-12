import { useEffect, useState, type JSX } from 'react'
import { Stage } from './Stage'
import { detectLocale, LOCALES, MESSAGES, type Locale, type Messages, type Platform } from './i18n'
import {
  detectPlatform,
  fetchReleases,
  formatSize,
  mirrorUrl,
  RELEASES_URL,
  REPO,
  type Release,
  type ReleaseAsset,
  type Releases
} from './releases'

const PLATFORM_ORDER: Platform[] = ['windows', 'macos', 'linux', 'android']

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: Releases }

function mainAsset(release: Release, p: Platform): ReleaseAsset | undefined {
  const files: ReleaseAsset[] = release.assets.filter(
    (a: ReleaseAsset): boolean => a.platform === p && !/\.(msi|deb|rpm)$/i.test(a.name)
  )
  return files.find((a: ReleaseAsset): boolean => /arm64/i.test(a.name)) ?? files[0]
}

function ReleaseBand(props: {
  title: string
  release: Release | null
  t: Messages
  locale: Locale
  platform: Platform | null
  downloadUrl: (url: string) => string
}): JSX.Element {
  const { title, release, t, locale, platform, downloadUrl } = props

  return (
    <article className="telop">
      <div className="telop-body">
        <h3>{title}</h3>
        {release === null ? (
          <p className="muted">{t.noRelease}</p>
        ) : (
          <>
            <p className="version">{release.tag}</p>
            <p className="muted">
              {t.released} {new Date(release.publishedAt).toLocaleDateString(locale)}
              {' / '}
              <a href={release.url} target="_blank" rel="noreferrer">
                {t.changelog}
              </a>
            </p>
            <div className="pbtns">
              {PLATFORM_ORDER.map((p: Platform): JSX.Element | null => {
                const a: ReleaseAsset | undefined = mainAsset(release, p)
                if (a === undefined) return null
                return (
                  <a className={`pbtn${p === platform ? ' rec' : ''}`} href={downloadUrl(a.url)} key={p}>
                    {t.platforms[p]}
                    <small>{formatSize(a.size)}</small>
                  </a>
                )
              })}
            </div>
            <details>
              <summary>{t.otherFiles}</summary>
              {PLATFORM_ORDER.map((p: Platform): JSX.Element | null => {
                const files: ReleaseAsset[] = release.assets.filter((a: ReleaseAsset): boolean => a.platform === p)
                if (files.length === 0) return null
                return (
                  <div className="platform" key={p}>
                    <strong>{t.platforms[p]}</strong>
                    <ul>
                      {files.map(
                        (a: ReleaseAsset): JSX.Element => (
                          <li key={a.name}>
                            <a href={downloadUrl(a.url)}>{a.name}</a> <span className="muted">{formatSize(a.size)}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )
              })}
            </details>
          </>
        )}
      </div>
    </article>
  )
}

export function App(): JSX.Element {
  const [locale, setLocale] = useState<Locale>(detectLocale)
  const [state, setState] = useState<LoadState>({ status: 'loading' })
  const [useMirror, setUseMirror] = useState<boolean>((): boolean => localStorage.getItem('mirror') === '1')
  const t: Messages = MESSAGES[locale]
  const platform: Platform | null = detectPlatform()
  const downloadUrl = (url: string): string => (useMirror ? mirrorUrl(url) : url)

  useEffect((): void => {
    document.documentElement.lang = locale
    localStorage.setItem('locale', locale)
  }, [locale])

  useEffect((): void => {
    localStorage.setItem('mirror', useMirror ? '1' : '0')
  }, [useMirror])

  useEffect((): (() => void) => {
    const controller = new AbortController()
    fetchReleases(controller.signal)
      .then((data: Releases): void => setState({ status: 'ready', data }))
      .catch((e: unknown): void => {
        if (!controller.signal.aborted) {
          console.error(e)
          setState({ status: 'error' })
        }
      })
    return (): void => controller.abort()
  }, [])

  return (
    <>
      <header className="topbar">
        <span className="brand">MySekaiStoryteller</span>
        <nav className="langs" aria-label="Language">
          {LOCALES.map((l) => (
            <button
              key={l.id}
              type="button"
              className={l.id === locale ? 'on' : ''}
              aria-pressed={l.id === locale}
              onClick={(): void => setLocale(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="hero">
        <div className="title">
          <h1>
            <span>MySekai</span> <span>Storyteller</span>
          </h1>
          <p className="tagline">{t.tagline}</p>
          <p className="cta">
            <a className="button" href="#download">
              {t.downloadTitle}
            </a>
            <a className="ghost" href={`https://github.com/${REPO}`} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>
        <Stage key={locale} speaker={t.speaker} script={t.script} />
      </div>

      <main>
        <section id="download">
          <div className="section-head">
            <h2>{t.downloadTitle}</h2>
            <div className="seg" role="radiogroup" aria-label={t.downloadTitle}>
              <span className="thumb" style={{ transform: useMirror ? 'translateX(100%)' : 'none' }} />
              <button type="button" role="radio" aria-checked={!useMirror} onClick={(): void => setUseMirror(false)}>
                {t.sourceDirect}
              </button>
              <button type="button" role="radio" aria-checked={useMirror} onClick={(): void => setUseMirror(true)}>
                {t.sourceMirror}
              </button>
            </div>
          </div>
          {t.slowNotice ? (
            <div className="notice" role="note">
              <p>{useMirror ? t.slowNotice.mirrored : t.slowNotice.direct}</p>
              <button type="button" onClick={(): void => setUseMirror(!useMirror)}>
                {useMirror ? t.slowNotice.useDirect : t.slowNotice.useMirror}
              </button>
            </div>
          ) : (
            <p className="muted hint pad">{useMirror ? t.mirrorHint : t.directHint}</p>
          )}
          {state.status === 'loading' && <p className="muted pad">{t.loading}</p>}
          {state.status === 'error' && <p className="muted pad">{t.loadFailed}</p>}
          {state.status === 'ready' && (
            <>
              <ReleaseBand title={t.stable} release={state.data.stable} t={t} locale={locale} platform={platform} downloadUrl={downloadUrl} />
              <ReleaseBand title={t.preview} release={state.data.preview} t={t} locale={locale} platform={platform} downloadUrl={downloadUrl} />
            </>
          )}
          <p className="pad">
            <a href={RELEASES_URL} target="_blank" rel="noreferrer">
              {t.allReleases}
            </a>
          </p>
        </section>

        <section>
          <h2>{t.featuresTitle}</h2>
          <ul className="features">
            {t.features.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <nav className="links" aria-label={t.communityTitle}>
          <a href="https://qm.qq.com/q/TIFODIZkKk" target="_blank" rel="noreferrer">
            QQ 753850881
          </a>
          <a href={`https://github.com/${REPO}`} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <p>{t.footer}</p>
      </footer>
    </>
  )
}
