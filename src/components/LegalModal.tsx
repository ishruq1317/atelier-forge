import { siteConfig } from '../config/siteConfig'
import { useApp } from '../state'
import { useDialog } from '../lib/useDialog'
import { Close } from './Icons'

const s = siteConfig.studio
const DOCS = {
  imp: { title: 'Impressum', body: [
    [s.legalName, `${s.street}, ${s.zip} ${s.city}, Schweiz`],
    ['Handelsregister', `Eingetragen im Handelsregister des Kantons Zürich · UID: ${s.uid} · MWST-Nr.: ${s.uid} MWST`],
    ['Geschäftsführung', '[MANAGING DIRECTOR NAME]'],
    ['Kontakt', `${siteConfig.contact.phoneDisplay} · ${s.email}`],
    ['Haftungsausschluss', 'Alle Inhalte wurden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität übernehmen wir keine Gewähr. Demo-Studio: fiktive Angaben.'],
  ] },
  priv: { title: 'Privacy Policy (GDPR / nDSG)', body: [
    ['Controller', `${s.legalName}, ${s.street}, ${s.zip} ${s.city}. Data protection contact: privacy@atelierforge.ch.`],
    ['What we process', 'Booking data (name, email, phone, experience level, optional injury note) to run reservations; with consent, anonymised studio analytics and saved booking preferences.'],
    ['Legal basis', 'Contract performance (Art. 6(1)(b) GDPR; Art. 31 nDSG) for bookings; consent (Art. 6(1)(a) GDPR) for analytics and preferences, revocable anytime via Cookie Settings.'],
    ['Health notes', 'Injury notes are sensitive data, used only by your coach for scaling and deleted 12 months after your last visit.'],
    ['Storage', 'This demo stores your language and cookie choices in your browser (localStorage) only. No booking data leaves your device.'],
    ['Your rights', 'Access, rectification, erasure, restriction, portability and objection. Complaints: FDPIC (Switzerland) or your EU supervisory authority.'],
  ] },
  agb: { title: 'Allgemeine Geschäftsbedingungen (AGB)', body: [
    ['1. Buchungen', `Reservationen sind nach Bestätigung verbindlich. Die Probestunde kostet ${siteConfig.currency.symbol} ${siteConfig.trialPrice} und ist einmal pro Person buchbar.`],
    ['2. Stornierung', 'Reformer-Klassen bis 12 Stunden, Forge-Klassen bis 6 Stunden vor Beginn kostenlos stornierbar. Danach wird die Klasse verrechnet.'],
    ['3. Abos & Mitgliedschaften', '10er-Abos sind 4 Monate gültig. Monatliche Mitgliedschaften sind mit 30 Tagen Frist kündbar; Jahres-Founder sind fest für 12 Monate.'],
    ['4. Gesundheit', 'Teilnahme auf eigene Verantwortung. Bitte informieren Sie Ihren Coach über Verletzungen oder Schwangerschaft.'],
    ['5. Gerichtsstand', 'Es gilt Schweizer Recht. Gerichtsstand ist Zürich.'],
  ] },
}

export default function LegalModal() {
  const { legal, setLegal, t } = useApp()
  const ref = useDialog<HTMLDivElement>(() => setLegal(null))
  if (!legal) return null
  const doc = DOCS[legal]
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-basalt/45 p-4 backdrop-blur-sm" style={{ animation: 'fade .4s var(--ease) both' }} onClick={() => setLegal(null)}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="legal-h" onClick={(e) => e.stopPropagation()}
        className="rise max-h-[min(80vh,720px)] w-[min(680px,100%)] overflow-auto rounded-2xl bg-white p-[clamp(24px,4vw,40px)]">
        <div className="flex items-center justify-between gap-4">
          <h2 id="legal-h" className="m-0 font-display text-[28px] font-normal">{doc.title}</h2>
          <button type="button" aria-label={t.nav.close} onClick={() => setLegal(null)} className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[rgba(21,21,19,.14)]"><Close /></button>
        </div>
        {doc.body.map(([h, p]) => (
          <div key={h}><h3 className="m-0 mt-5 mb-1.5 text-[15px] font-semibold">{h}</h3><p className="m-0 text-sm leading-[1.65] text-ink2">{p}</p></div>
        ))}
      </div>
    </div>
  )
}
