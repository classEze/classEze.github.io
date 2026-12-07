type Props = { eyebrow: string; title: string; description?: string }
export default function SectionTitle({ eyebrow, title, description }: Props) {
  return <div className="section-title"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="muted">{description}</p>}</div>
}
