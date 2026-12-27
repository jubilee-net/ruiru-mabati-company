import { buildWhatsAppLink } from '@/lib/format';

// Renders: 0711 / 0722 / 0733, each number a working link.
export default function NumberLinks({ numbers = [], kind, message = '', className = '' }) {
  return numbers.map((n, i) => (
    <span key={n}>
      {i > 0 ? ' / ' : ''}
      <a
        href={kind === 'call' ? `tel:${n}` : buildWhatsAppLink(n, message)}
        {...(kind === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={className}
      >
        {n}
      </a>
    </span>
  ));
}
