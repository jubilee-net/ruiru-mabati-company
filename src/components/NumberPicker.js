import { buildWhatsAppLink } from '@/lib/format';

function hrefFor(kind, n, message) {
  return kind === 'call' ? `tel:${String(n).replace(/\s/g, '')}` : buildWhatsAppLink(n, message || '');
}

// Shows one button when there is one number, otherwise a menu (or a list of buttons)
// so that every number works.
export default function NumberPicker({
  numbers = [],
  kind,
  message = '',
  label,
  className = '',
  wrapperClass = '',
  mode = 'menu',
  onClick,
  align = 'left',
  up = false,
}) {
  if (!numbers.length) return null;
  const ext = kind === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  if (numbers.length === 1) {
    return (
      <a href={hrefFor(kind, numbers[0], message)} {...ext} className={`${className} ${wrapperClass}`} onClick={onClick}>
        {label}
      </a>
    );
  }

  if (mode === 'list') {
    return (
      <div className={`flex flex-col gap-2 ${wrapperClass}`}>
        {numbers.map((n) => (
          <a key={n} href={hrefFor(kind, n, message)} {...ext} className={className} onClick={onClick}>
            {label} {n}
          </a>
        ))}
      </div>
    );
  }

  return (
    <details className={`relative ${wrapperClass}`}>
      <summary className={`${className} w-full cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden`}>
        {label} &#9662;
      </summary>
      <div
        className={`absolute z-50 min-w-[13rem] rounded-md bg-white p-1 shadow-lg ring-1 ring-black/10 ${
          up ? 'bottom-full mb-1' : 'top-full mt-1'
        } ${align === 'right' ? 'right-0' : 'left-0'}`}
      >
        {numbers.map((n) => (
          <a
            key={n}
            href={hrefFor(kind, n, message)}
            {...ext}
            onClick={onClick}
            className="block rounded px-3 py-2 text-sm font-semibold normal-case tracking-normal text-ink-950 hover:bg-steel-100"
          >
            {kind === 'call' ? 'Call' : 'WhatsApp'} {n}
          </a>
        ))}
      </div>
    </details>
  );
}
