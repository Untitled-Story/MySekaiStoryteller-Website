export type Locale = 'zh-CN' | 'en' | 'ja'

export interface Messages {
  tagline: string
  intro: string
  speaker: string
  script: string[]
  featuresTitle: string
  features: { title: string; body: string }[]
  downloadTitle: string
  stable: string
  preview: string
  noRelease: string
  loading: string
  loadFailed: string
  allReleases: string
  sourceDirect: string
  sourceMirror: string
  directHint: string
  mirrorHint: string
  /** Shown only for locales whose readers commonly reach GitHub slowly. */
  slowNotice?: { direct: string; useMirror: string; mirrored: string; useDirect: string }
  recommended: string
  released: string
  changelog: string
  otherFiles: string
  platforms: Record<Platform, string>
  communityTitle: string
  footer: string
}

export type Platform = 'windows' | 'macos' | 'linux' | 'android'

export const LOCALES: { id: Locale; label: string }[] = [
  { id: 'zh-CN', label: '简体中文' },
  { id: 'en', label: 'English' },
  { id: 'ja', label: '日本語' }
]

const platforms = {
  'zh-CN': { windows: 'Windows', macos: 'macOS', linux: 'Linux', android: 'Android' },
  en: { windows: 'Windows', macos: 'macOS', linux: 'Linux', android: 'Android' },
  ja: { windows: 'Windows', macos: 'macOS', linux: 'Linux', android: 'Android' }
}

export const MESSAGES: Record<Locale, Messages> = {
  'zh-CN': {
    speaker: 'MySekaiStoryteller',
    script: [
      '选好 Live2D 模型、背景和语音。',
      '把对话、动作、转场和特效排成片段，拖一拖就能换顺序。',
      '在编辑器里实时预览，在播放器里完整放映。',
      'Windows、macOS、Linux 和 Android 都有对应版本，往下就能下载。'
    ],
    tagline: '适用于《Project SEKAI》的 Live2D 同人故事编辑器。',
    intro:
      '用 Live2D 模型、背景、语音、转场和视觉特效，拼出你想讲的故事，并实时预览效果。支持桌面端和 Android。',
    featuresTitle: '功能',
    features: [
      { title: '片段式创作', body: '对话、场景切换、动作、特效……想加什么加什么。' },
      { title: '多游戏 Live2D', body: '支持多款游戏的 Live2D 模型，不只是 Project SEKAI。' },
      { title: '并行片段', body: '用 Parallel 让多个动画同时进行。' },
      { title: '拖拽排序', body: '拖拽即可调整片段顺序。' },
      { title: '唇形同步', body: '让角色的口型跟上语音。' },
      { title: '实时预览', body: '编辑器内实时预览，独立播放器窗口完整放映。' }
    ],
    downloadTitle: '下载',
    stable: '最新正式版',
    preview: '最新预览版',
    noRelease: '暂无',
    loading: '正在获取版本信息…',
    loadFailed: '无法获取版本信息，请直接前往 GitHub Releases。',
    allReleases: '全部版本',
    sourceDirect: 'GitHub 直连',
    sourceMirror: '镜像加速',
    directHint: '从 GitHub 官方发布页下载。',
    mirrorHint: '访问 GitHub 较慢时使用。镜像由第三方提供，请留意文件来源。',
    slowNotice: {
      direct: '在国内访问 GitHub 下载可能很慢，甚至失败。',
      useMirror: '使用镜像加速',
      mirrored: '已启用镜像加速。镜像由第三方提供，请留意文件来源。',
      useDirect: '改回 GitHub 直连'
    },
    recommended: '推荐',
    released: '发布于',
    changelog: '更新日志',
    otherFiles: '其他安装包',
    platforms: platforms['zh-CN'],
    communityTitle: '社区',
    footer: '以 GPL-3.0 协议开源。'
  },
  en: {
    speaker: 'MySekaiStoryteller',
    script: [
      'Pick a Live2D model, a background and a voice.',
      'Line up dialogue, motions, transitions and effects as snippets. Drag to reorder.',
      'Preview live in the editor. Play the whole story in the player.',
      'It runs on Windows, macOS, Linux and Android. Downloads are just below.'
    ],
    tagline: 'A fan story editor for Project SEKAI — Live2D, voices, effects, and more.',
    intro:
      'Build fan stories using Live2D models, backgrounds, voices, transitions, and visual effects — then preview them in real time. Available on desktop and Android.',
    featuresTitle: 'Features',
    features: [
      { title: 'Snippet-based', body: 'Compose stories from dialogue, scene changes, motions, effects, and more.' },
      { title: 'Multi-game Live2D', body: 'Works with models from multiple games, not just Project SEKAI.' },
      { title: 'Parallel snippets', body: 'Run several animations simultaneously.' },
      { title: 'Drag and drop', body: 'Reorder snippets by dragging.' },
      { title: 'Lip-sync', body: 'Mouth movements follow the voice.' },
      { title: 'Real-time preview', body: 'Preview in the editor; full playback in a dedicated player window.' }
    ],
    downloadTitle: 'Download',
    stable: 'Latest stable',
    preview: 'Latest preview',
    noRelease: 'None yet',
    loading: 'Fetching release info…',
    loadFailed: 'Could not load release info. Please visit GitHub Releases directly.',
    allReleases: 'All releases',
    sourceDirect: 'GitHub',
    sourceMirror: 'Mirror',
    directHint: 'Downloads come straight from GitHub Releases.',
    mirrorHint: 'Use if GitHub is slow for you. The mirror is run by a third party; check where the file comes from.',
    recommended: 'Recommended',
    released: 'Released',
    changelog: 'Release notes',
    otherFiles: 'Other packages',
    platforms: platforms.en,
    communityTitle: 'Community',
    footer: 'Open source under GPL-3.0.'
  },
  ja: {
    speaker: 'MySekaiStoryteller',
    script: [
      'Live2D モデル、背景、ボイスを選びます。',
      '会話、モーション、トランジション、エフェクトをスニペットとして並べ、ドラッグで順序を変えられます。',
      'エディタでリアルタイムにプレビューし、プレイヤーで全編を再生します。',
      'Windows、macOS、Linux、Android に対応しています。ダウンロードはこのすぐ下です。'
    ],
    tagline: 'プロジェクトセカイ向けの Live2D ファンストーリーエディタ。',
    intro:
      'Live2D モデル、背景、ボイス、トランジション、視覚効果でストーリーを組み立て、リアルタイムでプレビューできます。デスクトップと Android に対応。',
    featuresTitle: '機能',
    features: [
      { title: 'スニペット方式', body: '会話、シーン切り替え、モーション、エフェクトなどを組み合わせて制作。' },
      { title: '複数ゲームの Live2D', body: 'プロジェクトセカイ以外のゲームのモデルにも対応。' },
      { title: '並列スニペット', body: '複数のアニメーションを同時に実行。' },
      { title: 'ドラッグ&ドロップ', body: 'ドラッグでスニペットの順序を変更。' },
      { title: 'リップシンク', body: '口の動きをボイスに合わせます。' },
      { title: 'リアルタイムプレビュー', body: 'エディタ内でプレビュー、専用プレイヤーで全編再生。' }
    ],
    downloadTitle: 'ダウンロード',
    stable: '最新の安定版',
    preview: '最新のプレビュー版',
    noRelease: 'まだありません',
    loading: 'リリース情報を取得中…',
    loadFailed: 'リリース情報を取得できませんでした。GitHub Releases を直接ご確認ください。',
    allReleases: 'すべてのリリース',
    sourceDirect: 'GitHub 直接',
    sourceMirror: 'ミラー',
    directHint: 'GitHub Releases から直接ダウンロードします。',
    mirrorHint: 'GitHub が遅いときに使います。ミラーは第三者が運営しています。入手元にご注意ください。',
    recommended: 'おすすめ',
    released: '公開日',
    changelog: 'リリースノート',
    otherFiles: 'その他のパッケージ',
    platforms: platforms.ja,
    communityTitle: 'コミュニティ',
    footer: 'GPL-3.0 ライセンスで公開されています。'
  }
}

export function detectLocale(): Locale {
  const saved: string | null = localStorage.getItem('locale')
  if (saved === 'zh-CN' || saved === 'en' || saved === 'ja') return saved
  const lang: string = navigator.language.toLowerCase()
  if (lang.startsWith('zh')) return 'zh-CN'
  if (lang.startsWith('ja')) return 'ja'
  return 'en'
}
