import { getSiteSettings } from '@/lib/content';
import { getNumbers } from '@/lib/format';
import NumberLinks from '@/components/NumberLinks';
import NumberPicker from '@/components/NumberPicker';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact Ruiru Mabati Factory by phone or WhatsApp for mabati and roofing enquiries.',
};

export default function ContactPage() {
  const settings = getSiteSettings();
  const callNumbers = getNumbers(settings, 'call');
  const waNumbers = getNumbers(settings, 'whatsapp');
  const message = 'Hello Ruiru Mabati Factory, I would like to make an enquiry.';

  return (
    <div className="container-x max-w-2xl py-12">
      <h1 className="font-display text-3xl text-ink-950">Contact Us</h1>
      <p className="mt-2 text-steel-500">{settings.businessDescription}</p>

      <dl className="mt-8 space-y-5 rounded-lg border border-ink-800/10 bg-steel-100/40 p-6">
        <div><dt className="text-xs font-bold uppercase tracking-wide text-steel-500">Business</dt><dd className="text-ink-950">{settings.businessName}</dd></div>
        <div><dt className="text-xs font-bold uppercase tracking-wide text-steel-500">Phone</dt><dd><NumberLinks numbers={callNumbers} kind="call" className="text-rust-600 hover:underline" /></dd></div>
        <div><dt className="text-xs font-bold uppercase tracking-wide text-steel-500">WhatsApp</dt><dd><NumberLinks numbers={waNumbers} kind="whatsapp" message={message} className="text-rust-600 hover:underline" /></dd></div>
        <div><dt className="text-xs font-bold uppercase tracking-wide text-steel-500">Email</dt><dd className="text-steel-700">{settings.email ? <a href={`mailto:${settings.email}`} className="text-rust-600 hover:underline">{settings.email}</a> : null}</dd></div>
        <div><dt className="text-xs font-bold uppercase tracking-wide text-steel-500">Location</dt><dd className="text-steel-700">{settings.location}</dd></div>
        <div><dt className="text-xs font-bold uppercase tracking-wide text-steel-500">Opening Hours</dt><dd className="text-steel-700">{settings.openingHours}</dd></div>
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        <NumberPicker numbers={waNumbers} kind="whatsapp" message={message} label="Message on WhatsApp" className="btn-whatsapp" mode="list" />
        <NumberPicker numbers={callNumbers} kind="call" label="Call" className="btn-primary" mode="list" />
      </div>

    </div>
  );
}
