import styles from './Apps.module.css';
import tallyTimerIcon from '../../assets/apps/tally-timer.png';
import { profile } from '../../data/profile';

import type { AppLink, AppPlatform, AppWork } from '../../data/profile';
import type { FC } from 'react';

const icons: Record<AppWork['id'], string> = {
  'tally-timer': tallyTimerIcon,
};

const platformLabels: Record<AppPlatform, string> = {
  macos: 'macOS',
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
};

const linkLabels: Record<AppLink['type'], string> = {
  website: '公式サイト',
  download: 'ダウンロード',
  appStore: 'App Store',
  googlePlay: 'Google Play',
  github: 'GitHub',
};

const statusLabels: Record<NonNullable<AppWork['status']>, string> = {
  released: '公開中',
  developing: '開発中',
};

export const Apps: FC = () => (
  <section className={styles.apps} aria-labelledby="apps-title">
    <h2 id="apps-title" className={styles.heading}>
      {profile.appsHeading}
    </h2>
    <ul className={styles.list}>
      {profile.apps.map((app: AppWork) => (
        <li key={app.id}>
          <article className={styles.card} aria-labelledby={`app-${app.id}`}>
            <div className={styles.header}>
              <img className={styles.icon} src={icons[app.id]} width="64" height="64" alt="" />
              <div className={styles.identity}>
                <h3 id={`app-${app.id}`} className={styles.name}>
                  {app.name}
                </h3>
                <p className={styles.meta}>
                  {app.platforms.map((platform) => platformLabels[platform]).join(' / ')}
                  {app.status && <span className={styles.status}>{statusLabels[app.status]}</span>}
                </p>
              </div>
            </div>
            <p className={styles.description}>{app.description}</p>
            {app.tech && (
              <ul className={styles.tags} aria-label="使用技術">
                {app.tech.map((tech) => (
                  <li key={tech} className={styles.tag}>
                    {tech}
                  </li>
                ))}
              </ul>
            )}
            <ul className={styles.actions}>
              {app.links.map((link) => (
                <li key={link.type}>
                  <a
                    className={link.type === 'website' ? styles.primary : styles.secondary}
                    href={link.url}
                    aria-label={`${app.name}の${linkLabels[link.type]}`}
                  >
                    {linkLabels[link.type]}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ul>
  </section>
);
