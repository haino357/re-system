export interface ActivityLink {
  readonly id: 'github' | 'blog' | 'zenn' | 'qiita' | 'note' | 'coffee';
  readonly name: string;
  readonly description: string;
  readonly url: string;
}

export interface SocialProfile {
  readonly id: 'x' | 'instagram';
  readonly name: string;
  readonly handle: string;
  readonly url: string;
}

export type AppPlatform = 'macos' | 'ios' | 'android' | 'web';

export interface AppLink {
  readonly type: 'website' | 'download' | 'appStore' | 'googlePlay' | 'github';
  readonly url: string;
}

export interface AppWork {
  readonly id: 'tally-timer';
  readonly name: string;
  readonly description: string;
  readonly platforms: readonly AppPlatform[];
  readonly links: readonly AppLink[];
  readonly tech?: readonly string[];
  readonly status?: 'released' | 'developing';
}

// ページに表示する文言とリンク。表示順は配列順。URLのない項目は配列に含めない。
export const profile = {
  brand: 'Re:system',
  role: 'モバイル・フロントエンドエンジニア',
  introduction: [
    '関西を拠点に、アプリとWebをつくっています。',
    '開発のこと、日々の学び、コミュニティのこと。',
    '活動と連絡先をここにまとめました。',
  ],
  email: 'tosho427.sysdiv@gmail.com',
  contactLabel: 'メールで問い合わせる',
  socials: [
    {
      id: 'x',
      name: 'X',
      handle: '@hai_haino',
      url: 'https://x.com/hai_haino',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@hai_haino278',
      url: 'https://www.instagram.com/hai_haino278',
    },
  ] satisfies readonly SocialProfile[],
  appsHeading: '制作アプリ',
  apps: [
    {
      id: 'tally-timer',
      name: 'Tally Timer',
      description:
        'メニューバーに常駐するタイマー。完了するたびに回数を数えるので、ポモドーロのセット数管理に使えます。',
      platforms: ['macos'],
      tech: ['Swift', 'SwiftUI'],
      status: 'released',
      links: [
        { type: 'website', url: 'https://haino357.github.io/TimerCounter/app/' },
        { type: 'download', url: 'https://github.com/haino357/TimerCounter/releases' },
        { type: 'github', url: 'https://github.com/haino357/TimerCounter' },
      ],
    },
  ] satisfies readonly AppWork[],
  linksHeading: '活動・発信',
  links: [
    {
      id: 'github',
      name: 'GitHub',
      description: '開発・制作物',
      url: 'https://github.com/haino357',
    },
    {
      id: 'blog',
      name: 'はてなブログ',
      description: '記事・記録',
      url: 'https://hai-haino.hatenablog.com/',
    },
    { id: 'zenn', name: 'Zenn', description: '技術記事', url: 'https://zenn.dev/haitak' },
    { id: 'qiita', name: 'Qiita', description: '技術記事', url: 'https://qiita.com/hai_haino' },
    { id: 'note', name: 'note', description: '思考・学びの記録', url: 'https://note.com/hainote' },
    {
      id: 'coffee',
      name: 'Buy Me a Coffee',
      description: '活動の応援',
      url: 'https://www.buymeacoffee.com/sholvgm88',
    },
  ] satisfies readonly ActivityLink[],
} as const;
