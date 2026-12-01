import styles from './HowRankingWorksPage.module.css'

export function HowRankingWorksPage() {
  return (
    <article className={styles.page}>
      <p className="small">Last updated 1 Dec 2026</p>
      <h1 className="heading-1">How ranking works</h1>
      <p className="body">
        Tongues ranks AI launches using four signals. Nobody can pay to rank higher.
      </p>

      <section className={styles.section} aria-labelledby="signal-match">
        <h2 id="signal-match" className="heading-2">
          1. Match
        </h2>
        <p className="body">
          How well the launch fits your search, in any of our 7 languages. This counts first: a launch
          that doesn&apos;t match ranks low, however new or well shown it is.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="signal-freshness">
        <h2 id="signal-freshness" className="heading-2">
          2. Freshness
        </h2>
        <p className="body">
          How recently Tongues first saw it, anywhere in the world. A later translation doesn&apos;t make
          it new again.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="signal-evidence">
        <h2 id="signal-evidence" className="heading-2">
          3. Evidence
        </h2>
        <p className="body">
          Whether the launch comes from the maker&apos;s own page, has a working demo or code, and is covered
          by others. Claims stay labelled as claims.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="signal-variety">
        <h2 id="signal-variety" className="heading-2">
          4. Variety
        </h2>
        <p className="body">
          Copies of the same launch become one result. One maker gets at most 2 of the top 10 places,
          unless you searched for that maker.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="weighed">
        <h2 id="weighed" className="heading-2">
          How they&apos;re weighed
        </h2>
        <p className="body">
          Match counts first. Freshness and evidence are then weighed against each other, depending on what
          you search for:
        </p>
        <ul className={styles.bullets}>
          <li>
            News-like searches (&quot;latest video agents&quot;): freshness counts most.
          </li>
          <li>A product by name: evidence counts most.</li>
          <li>How-to or &quot;what is…&quot; searches: evidence counts most, and age hardly matters.</li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="dial-section">
        <h2 id="dial-section" className="heading-2">
          Fresh · Balanced · Established
        </h2>
        <p className="body">
          The dial above the results moves the balance between freshness and evidence. Match and variety
          stay the same.
        </p>
        <div className={styles.dialDemo} aria-hidden="true">
          <span className={styles.dialChip}>Fresh</span>
          <span className={`${styles.dialChip} ${styles.dialSelected}`}>Balanced</span>
          <span className={styles.dialChip}>Established</span>
        </div>
        <ul className={styles.dialList}>
          <li>
            <strong>Fresh:</strong> newer launches count more, even with less evidence.
          </li>
          <li>
            <strong>Balanced (default):</strong> the weighting for your type of search, as above.
          </li>
          <li>
            <strong>Established:</strong> well-shown launches count more, even if older.
          </li>
        </ul>
        <p className="small">
          Your choice lasts for this visit only. We don&apos;t build a profile of you.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="never">
        <h2 id="never" className="heading-2">
          What we never do
        </h2>
        <p className="body">Sell placement or show ads in results.</p>
        <p className="body">Rank results by your search history.</p>
      </section>

      <section className={styles.section} aria-labelledby="why-link">
        <h2 id="why-link" className="heading-2">
          Why this result?
        </h2>
        <p className="body">
          Every result has a Why this result? link that shows these signals for that launch.
        </p>
      </section>
    </article>
  )
}