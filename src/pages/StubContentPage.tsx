type Props = { title: string; body: string }

export function StubContentPage({ title, body }: Props) {
  return (
    <article>
      <h1 className="heading-1">{title}</h1>
      <p className="body">{body}</p>
    </article>
  )
}