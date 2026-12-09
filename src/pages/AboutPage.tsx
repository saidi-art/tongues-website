import { Link } from 'react-router-dom'
import styles from './AboutPage.module.css'

export function AboutPage() {
  return (
    <article className={styles.page}>
      <h1 className="heading-1">About Tongues</h1>
      <p className="body">New AI launches, from anywhere, in English.</p>
      <p className="body">
        Tools and models often appear on the web before they show up in English-language news. Tongues tracks
        what launched recently and shows you concise English summaries with a link to the source.
      </p>

      <section className={styles.section} aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="heading-2">
          How it works
        </h2>
        <ul className={styles.bullets}>
          <li>We read what the web returned and match it to your search.</li>
          <li>
            Each launch gets a <strong>First seen</strong> time: when Tongues first spotted it.
          </li>
          <li>Duplicate reports of the same launch are grouped into one result, with every source listed.</li>
          <li>Summaries are written in English from the sources. Anything machine-generated is labelled.</li>
        </ul>
        <Link to="/how-ranking-works" className={styles.inlineLink}>
          How ranking works →
        </Link>
      </section>

      <section className={styles.rulesCard} aria-labelledby="our-rules">
        <h2 id="our-rules" className="heading-2">
          Our rules
        </h2>
        <dl className={styles.ruleList}>
          <h3 className="body">We don&apos;t add facts.</h3>
          <dd className="body">Our summaries only say what the sources say. If we get something wrong, tell us.</dd>
          <h3 className="body">Claims aren&apos;t facts.</h3>
          <dd className="body">
            What makers say about their product is marked as theirs until it&apos;s shown.
          </dd>
          <h3 className="body">The source comes first.</h3>
          <dd className="body">We send you to the original page, not a copy.</dd>
          <h3 className="body">Publishers stay in control.</h3>
          <dd className="body">
            We respect opt-outs from text and data mining, and show only titles and short extracts with a link
            to the original.
          </dd>
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="where-ai">
        <h2 id="where-ai" className="heading-2">
          Where AI is used
        </h2>
        <p className="body">
          AI helps us find launches, group the same launch from different sources, and write short English
          summaries. Anything machine-generated is labelled at the point you see it.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="contact-block">
        <h2 id="contact-block" className="heading-2">
          Contact and takedowns
        </h2>
        <p className="body">
          If a summary is wrong, a page should not appear in results, or you want something removed, contact
          us.
        </p>
        <Link to="/contact" className={styles.contactBtn}>
          Contact us
        </Link>
        <p className="small">Tongues stores your data in the EU.</p>
      </section>
    </article>
  )
}