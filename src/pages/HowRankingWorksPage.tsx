import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getHomeStrip } from '../api/client'
import { FreshDial } from '../components/FreshDial'
import { useDial } from '../context/DialContext'
import styles from './HowRankingWorksPage.module.css'

export function HowRankingWorksPage() {
  const { dial, setDial, resetDial } = useDial()
  const [exampleId, setExampleId] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    getHomeStrip()
      .then((items) => {
        if (!cancelled) setExampleId(items[0]?.id ?? null)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <article className={styles.page}>
      <p className="small">Last updated 1 Dec 2026</p>
      <h1 className="heading-1">How ranking works</h1>
      <p className="body">
        Tongues ranks AI launches using four signals. Nobody can pay to rank higher.
      </p>

      <section className={styles.signalCard} aria-labelledby="signal-match">
        <span className={styles.badge}>1</span>
        <div className={styles.signalBody}>
          <h2 id="signal-match" className="heading-2">
            Match
          </h2>
          <p className="body">
            How well the launch fits your search, in any of our 7 languages. This counts first: a launch
            that doesn&apos;t match ranks low, however new or well shown it is.
          </p>
        </div>
      </section>

      <section className={styles.signalCard} aria-labelledby="signal-freshness">
        <span className={styles.badge}>2</span>
        <div className={styles.signalBody}>
          <h2 id="signal-freshness" className="heading-2">
            Freshness
          </h2>
          <p className="body">
            How recently Tongues first saw it, anywhere in the world. A later translation doesn&apos;t make
            it new again.
          </p>
        </div>
      </section>

      <section className={styles.signalCard} aria-labelledby="signal-evidence">
        <span className={styles.badge}>3</span>
        <div className={styles.signalBody}>
          <h2 id="signal-evidence" className="heading-2">
            Evidence
          </h2>
          <p className="body">
            An AI reviewer scores five things equally: is it new, is it shown working (a demo, code or the
            maker&apos;s own page), is it ready to use, is it clear what it does, and is it covered by others.
            Claims stay labelled as claims.
          </p>
        </div>
      </section>

      <section className={styles.signalCard} aria-labelledby="signal-variety">
        <span className={styles.badge}>4</span>
        <div className={styles.signalBody}>
          <h2 id="signal-variety" className="heading-2">
            Variety
          </h2>
          <p className="body">
            Copies of the same launch become one result. One maker gets at most 2 of the top 10 places,
            unless you searched for that maker.
          </p>
        </div>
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
            <strong>News-like searches</strong> (&quot;latest video agents&quot;): freshness counts most.
          </li>
          <li>
            <strong>A product by name:</strong> evidence counts most.
          </li>
          <li>
            <strong>How-to or &quot;what is…&quot; searches:</strong> evidence counts most, and age hardly
            matters.
          </li>
        </ul>
        <p className="body">
          For how-to searches, we may show results in your interface language first, then add other languages.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="dial-section">
        <h2 id="dial-section" className="heading-2">
          You can change the balance
        </h2>
        <p className="body">
          The dial above the results moves the balance between freshness and evidence. Match and variety stay
          the same.
        </p>
        <FreshDial value={dial} onChange={setDial} onReset={resetDial} />
        <p className="small">
          This is the real dial: your choice applies to the results you see this visit.{' '}
          <Link to="/search">Try it on a search &rarr;</Link>
        </p>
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
          Your choice lasts for this visit only. We don&apos;t build a profile of you or use your past
          searches to rank results.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="never">
        <h2 id="never" className="heading-2">
          What we never do
        </h2>
        <ul className={styles.bullets}>
          <li>Sell placement or show ads in results.</li>
          <li>Rank results by your search history.</li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="why-link">
        <h2 id="why-link" className="heading-2">
          See it for any result
        </h2>
        <p className="body">
          Every result has a Why this result? link that shows these signals for that launch.
        </p>
        {exampleId ? (
          <Link to={`/launch/${exampleId}`} className={styles.exampleLink}>
            See an example &rarr;
          </Link>
        ) : null}
      </section>
    </article>
  )
}