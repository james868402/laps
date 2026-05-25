import { Link } from 'react-router-dom';

interface Props {
  items: { label: string; path?: string }[];
}

export default function Breadcrumb({ items }: Props) {
  return (
    <nav aria-label="面包屑导航" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <svg className="w-3.5 h-3.5 text-warm-brown flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            {item.path && i < items.length - 1 ? (
              <Link to={item.path} className="hover:text-forest transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={i === items.length - 1 ? 'text-mid-brown font-medium' : ''}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
