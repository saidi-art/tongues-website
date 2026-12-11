import styles from './PricingPage.module.css'

const ROWS = [
  {
    name: 'Search',
    desc: 'Search the index of AI launches and research papers by keyword.',
    price: '$0.002',
    unit: 'per call',
  },
  {
    name: "Today's launches",
    desc: 'Launches recorded in the last 24 hours, newest first.',
    price: '$0.001',
    unit: 'per call',
  },
  {
    name: 'Launch detail',
    desc: 'The full record for one launch, by id.',
    price: '$0.001',
    unit: 'per call',
  },
  {
    name: 'Language coverage',
    desc: 'Which languages the current index covers, with counts.',
    price: 'Free',
    unit: '',
  },
]

export function PricingPage() {
  return (
    <article className={styles.page}>
      <p className="small">Last updated 11 Dec 2026</p>
      <h1 className="heading-1">API pricing</h1>
      <p className="body">
        The Tongues Search API is sold per call through o11. You pay only for successful calls: a
        call that errors, a search that returns no results, or an unknown launch id is not charged.
      </p>

      <section className={styles.section} aria-labelledby="prices">
        <h2 id="prices" className="heading-2">
          Prices
        </h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Endpoint</th>
              <th scope="col">What it returns</th>
              <th scope="col">Price</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <td>{row.desc}</td>
                <td className={styles.price}>
                  {row.price}
                  {row.unit ? <span className="small"> {row.unit}</span> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={styles.section} aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="heading-2">
          How it works
        </h2>
        <ul className={styles.bullets}>
          <li className="body">Prices are per successful call, in USD, billed through o11 (o11.ai).</li>
          <li className="body">The API serves English launches.</li>
          <li className="body">
            API keys are issued through o11. The endpoint reference lives at{' '}
            <a href="https://kubeai.info/docs">kubeai.info/docs</a>.
          </li>
          <li className="body">Questions: quotes@kubeai.info</li>
        </ul>
      </section>
    </article>
  )
}
