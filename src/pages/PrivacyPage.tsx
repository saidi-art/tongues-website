import { Link } from 'react-router-dom'
import styles from './PrivacyPage.module.css'

export function PrivacyPage() {
  return (
    <article className={styles.page}>
      <p className="small">Last updated 1 Dec 2026</p>
      <h1 className="heading-1">Privacy</h1>
      <p className="body">Tongues stores your data in the EU.</p>

      <section className={styles.section} aria-labelledby="what-we-collect">
        <h2 id="what-we-collect" className="heading-2">
          What we collect
        </h2>
        <p className="body">
          When you search, we process your query, the results we show you, and technical data needed to run the
          site (such as your browser language and basic connection information). In Phase 1 we do not build a
          profile of you or use your past searches to rank results.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="processors">
        <h2 id="processors" className="heading-2">
          Processors
        </h2>
        <p className="body">
          Some services that help us translate, summarise and rank results process data on our behalf. The
          following processors are based outside the European Union:
        </p>
        <ul className={styles.bullets}>
          <li>
            <strong>TokenHub</strong>, used for translation and related text processing.
          </li>
          <li>
            <strong>Grok</strong>, used for translation and related text processing.
          </li>
        </ul>
        <p className="body">
          We choose providers that meet our security and privacy requirements and limit what we send to what the
          service needs for your request.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="your-rights">
        <h2 id="your-rights" className="heading-2">
          Your choices
        </h2>
        <p className="body">
          You can clear your session by closing the browser. For corrections, removals or privacy questions,
          contact us.
        </p>
        <Link to="/contact" className={styles.inlineLink}>
          Contact and takedowns →
        </Link>
      </section>
    </article>
  )
}