'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import cfg from '@/lib/print.json'

/**
 * Versi PDF (halaman /cetak). Berkas PDF dibuat dari halaman ini dengan `npm run pdf`,
 * lalu diunduh lewat tombol "PDF" di header. Situs utama tidak memuat komponen ini.
 * 10 halaman A4 lanskap: gelap, hijau, dan terang bergantian; huruf Oswald raksasa; motif gelombang.
 * Teks dari kamus yang sama dengan situs; nama, kontak, angka, dan jumlah foto dari lib/print.json.
 */
const INK = '#0a0a0a'
const PAPER = '#f0f0f0'
const EM = '#10b981'
const EMB = '#34d399'
const EMD = '#047857'
const EMX = '#022c22'
const G = '#059669'
const MUTED = '#5c5c5c'
const OSW = 'var(--font-oswald), Impact, sans-serif'
const GREEN_BG = `linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`

const TOTAL = 6 + cfg.halamanPraktik.length
const PH = '209.6mm' // tinggi halaman

const list = (n: number) => Array.from({ length: n }, (_, k) => k + 1)
const parts = (s: string) => s.split('|').map((x) => x.trim()).filter(Boolean)
const dash = (s: string) => s.replace(/\s—\s/g, ' – ')

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

type Tone = 'paper' | 'dark' | 'green'

function Page({ n, tone, foot, children }: { n: number; tone: Tone; foot?: string; children: ReactNode }) {
  const bg = tone === 'paper' ? PAPER : tone === 'dark' ? INK : GREEN_BG
  const waves = tone === 'paper' ? { c: INK, o: 0.06 } : tone === 'dark' ? { c: EM, o: 0.16 } : { c: '#6ee7b7', o: 0.14 }
  const footer = foot ?? (tone === 'paper' ? MUTED : tone === 'dark' ? '#8a8a8a' : '#6ee7b7')
  return (
    <section className="pd-page" style={{ background: bg, color: tone === 'paper' ? INK : '#fff' }}>
      <div className="pd-body">
        <Waves c={waves.c} o={waves.o} />
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>{cfg.namaLengkap.toUpperCase()}</span>
        <span>{String(n).padStart(2, '0')} / {TOTAL}</span>
      </footer>
    </section>
  )
}

const Bleed = ({ x, w, children, style }: { x: string; w: string; children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: '-13mm', width: w, height: PH, overflow: 'hidden', ...style }}>{children}</div>
)

// judul raksasa ala hero situs: SVG supaya gradien memudar tercetak bersih dan lebarnya pas
function Giant({ text, id, em, fade = 0.92 }: { text: string; id: string; em: number; fade?: number }) {
  const W = 1000
  const cap = em * 0.76
  const H = Math.round(cap + em * 0.1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }} role="presentation">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={EMB} />
          <stop offset="0.38" stopColor={EMB} />
          <stop offset={fade} stopColor={EMB} stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y={cap + em * 0.04} textLength={W} lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`} style={{ fontFamily: OSW, fontWeight: 700, fontSize: em }}>{text}</text>
    </svg>
  )
}

const Outline = ({ children, size, color = '#fff', style }: { children: ReactNode; size: string; color?: string; style?: CSSProperties }) => (
  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: size, lineHeight: 1, color: 'transparent', WebkitTextStroke: `0.35mm ${color}`, ...style }}>{children}</span>
)

const Photo = ({ src, w, h, pos = 'center', fit = 'cover', style }: { src: string; w: string; h: string; pos?: string; fit?: 'cover' | 'contain'; style?: CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w, height: h, objectFit: fit, objectPosition: pos, display: 'block', flex: 'none', ...style }} />
)

const Label = ({ children, c = G }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)

const Title = ({ children, size = '28pt' }: { children: ReactNode; size?: string }) => (
  <h2 style={{ fontFamily: OSW, fontSize: size, fontWeight: 700, lineHeight: 1.04, textTransform: 'uppercase', marginTop: 3 }}>{children}</h2>
)

// kepala halaman: label + judul di kiri, keterangan di kanan
function Head({ label, title, sub, tone }: { label: string; title: string; sub?: string; tone: Tone }) {
  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '10mm' }}>
      <div>
        <Label c={tone === 'paper' ? G : EMB}>{label}</Label>
        <Title>{title}</Title>
      </div>
      {sub ? <p style={{ fontSize: '9pt', lineHeight: 1.5, maxWidth: '105mm', textAlign: 'right', color: tone === 'paper' ? '#444' : '#d1fae5', marginBottom: 2 }}>{sub}</p> : null}
    </div>
  )
}

// poin deskripsi; awalan "Bidang:" ditebalkan
function Bullets({ text, size, color }: { text: string; size: string; color: string }) {
  return (
    <ul style={{ marginTop: 6, paddingLeft: 11, fontSize: size, lineHeight: 1.46, listStyle: 'square', color }}>
      {parts(text).map((p) => {
        const cut = p.indexOf(': ')
        const lead = cut > 0 && cut < 40 ? p.slice(0, cut + 1) : ''
        return (
          <li key={p} style={{ marginBottom: 3 }}>
            {lead ? <b>{lead}</b> : null}{lead ? p.slice(lead.length) : p}
          </li>
        )
      })}
    </ul>
  )
}

// foto praktik: tata letak mengikuti jumlah foto; tanpa foto diganti kartu teks setinggi sama
function PracticePhotos({ n, count, label }: { n: number; count: number; label: string }) {
  const h = 62
  if (count === 0) {
    return (
      <div style={{ height: `${h}mm`, borderRadius: '4mm', background: `linear-gradient(150deg, ${EM} 0%, ${EMD} 100%)`, color: '#fff', display: 'flex', alignItems: 'flex-end', padding: '6mm' }}>
        <p style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 700, lineHeight: 1.2, textTransform: 'uppercase' }}>{label}</p>
      </div>
    )
  }
  const cols = count === 1 ? '1fr' : count === 3 ? '2fr 1fr' : '1fr 1fr'
  const rows = count >= 3 ? `${(h - 3) / 2}mm ${(h - 3) / 2}mm` : `${h}mm`
  return (
    <div style={{ display: 'grid', gridTemplateColumns: cols, gridTemplateRows: rows, gap: '3mm' }}>
      {list(count).map((m) => (
        <div key={m} style={{ position: 'relative', borderRadius: '4mm', overflow: 'hidden', gridRow: count === 3 && m === 1 ? '1 / span 2' : undefined }}>
          <Photo src={`/galeri/work-${n}-${m}.jpg`} w="100%" h="100%" style={{ position: 'absolute', inset: 0 }} />
        </div>
      ))}
    </div>
  )
}

export default function PrintDocument() {
  const { t } = useLanguage()
  const gpa = (i: number) => t(`education.${i}.gpa`).split('/')[0].trim()

  return (
    <div className="print-doc">
      {/* 1. Sampul */}
      <Page n={1} tone="dark">
        <div style={{ position: 'absolute', left: '50%', bottom: '-30mm', width: '170mm', height: '170mm', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.62) 0%, rgba(16,185,129,.18) 48%, rgba(16,185,129,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <p style={{ position: 'absolute', top: 0, left: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: EMB }}>{t('hero.based1')} · {t('hero.based2')}</p>
          <p style={{ position: 'absolute', top: 0, right: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: '#bdbdbd' }}>{cfg.tahun}</p>
          <div style={{ position: 'absolute', top: '9mm', left: 0, right: 0 }}><Giant text="PORTFOLIO" id="gpf" em={222} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: '-6.4mm', transform: 'translateX(-50%)', height: '112mm', width: 'auto' }} />
          <div style={{ position: 'absolute', left: 0, bottom: '9mm', width: '88mm' }}>
            <p style={{ fontSize: '11pt', color: '#bdbdbd' }}>{t('hero.hey')}</p>
            <p style={{ fontFamily: OSW, fontSize: '31pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 2 }}>{cfg.namaBaris.map((b) => <span key={b} style={{ display: 'block' }}>{b}</span>)}</p>
            <p style={{ fontFamily: OSW, fontSize: '14pt', letterSpacing: '0.08em', fontWeight: 600, color: EMB, marginTop: 4 }}>{cfg.gelar}</p>
            <p style={{ fontSize: '9.4pt', lineHeight: 1.5, marginTop: 8, maxWidth: '80mm', color: '#e5e5e5' }}>{t('hero.tagline')}</p>
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: '9mm', width: '80mm', textAlign: 'right' }}>
            <p style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 600, lineHeight: 1.1, textTransform: 'uppercase', color: EMB }}>{t('hero.role1')}</p>
            <p style={{ fontSize: '9.4pt', color: '#e5e5e5', marginTop: 5 }}>{t('hero.role2')}</p>
            <p style={{ fontSize: '8.6pt', color: '#a3a3a3', marginTop: 9, lineHeight: 1.6 }}>{t('hero.badge.major')}<br />{t('hero.badge.medal')}<br />{t('hero.badge.event')}</p>
          </div>
        </div>
      </Page>

      {/* 2. Tentang */}
      <Page n={2} tone="paper" foot={INK}>
        <Bleed x="-14mm" w="126mm" style={{ background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 100%)` }}>
          <svg viewBox="0 0 400 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }} fill="none" stroke="#fff"><path d="M-20 120C120 60 180 220 420 150" strokeWidth="2" /><path d="M-20 300C120 240 180 400 420 330" strokeWidth="2" /><path d="M-20 480C120 420 180 580 420 510" strokeWidth="2" /></svg>
        </Bleed>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '98mm 1fr', gap: '22mm', height: '100%' }}>
          <div style={{ color: '#fff' }}>
            <Label c={INK}>{t('about.label')}</Label>
            <Title size="30pt">{t('about.title')}</Title>
            <p style={{ fontSize: '10.4pt', lineHeight: 1.66, marginTop: 14, textAlign: 'justify', color: '#f0fdf4' }}>{t('about.bio1')}</p>
            <p style={{ fontSize: '12.5pt', fontStyle: 'italic', lineHeight: 1.45, marginTop: 14, padding: '3mm 0 0', borderTop: '1px solid rgba(255,255,255,.55)' }}>{t('about.quote')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
              {Object.entries(cfg.angka).map(([k, v]) => (
                <div key={k} style={{ background: INK, color: '#fff', borderRadius: '5mm', padding: '5mm 6mm' }}>
                  <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: EMB }}>{v}</p>
                  <p style={{ fontSize: 7.4, letterSpacing: '0.12em', fontWeight: 800, marginTop: 6 }}>{t(`metric.${k}`)}</p>
                  <p style={{ fontSize: '8pt', color: '#a3a3a3', marginTop: 2, lineHeight: 1.35 }}>{t(`metric.${k}.sub`)}</p>
                </div>
              ))}
            </div>
            <div>
              <Label>{t('trait.card.label')}</Label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '7mm', rowGap: '4mm', marginTop: 6 }}>
                {list(4).map((i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '8mm 1fr', gap: '2mm' }}>
                    <span style={{ width: '8mm', height: '8mm', borderRadius: '50%', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '11pt', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>
                    <div>
                      <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.1 }}>{t(`trait.${i}.title`)}</p>
                      <p style={{ fontSize: '8.4pt', lineHeight: 1.45, color: '#333', marginTop: 2 }}>{t(`trait.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: INK, color: '#fff', borderRadius: 99, padding: '3mm 6mm', display: 'flex', gap: '5mm', alignItems: 'center' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, width: '20mm' }}>{t('about.current.label')}</p>
              {list(3).map((i) => <p key={i} style={{ fontSize: '8.4pt', lineHeight: 1.3, flex: 1 }}><b>{t(`about.current.${i}.title`)}</b></p>)}
            </div>
          </div>
        </div>
      </Page>

      {/* 3. Pendidikan & sertifikasi */}
      <Page n={3} tone="dark">
        <div style={{ position: 'relative' }}>
          <Head tone="dark" label={t('education.label')} title={t('education.title')} />
          <div style={{ display: 'grid', gridTemplateColumns: '70mm minmax(0, 1fr) 82mm', gap: '7mm', marginTop: '12mm', alignItems: 'stretch' }}>
            <Photo src="/galeri/edu-1-1.jpg" w="70mm" h="93.3mm" style={{ borderRadius: '6mm', alignSelf: 'center' }} />
            <div style={{ border: `0.4mm solid ${EM}`, borderRadius: '6mm', padding: '7mm' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8mm' }}>
                <div>
                  <p style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 600, color: EMB }}>{dash(t('education.1.period'))}</p>
                  <h3 style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 700, lineHeight: 1.08, textTransform: 'uppercase', marginTop: 6 }}>{t('education.1.program')}</h3>
                  <p style={{ fontSize: '13pt', fontWeight: 700, color: '#a7f3d0', marginTop: 8 }}>{t('education.1.institution')}</p>
                </div>
                <div style={{ width: '29mm', height: '29mm', flex: 'none', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-8deg)' }}>
                  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '21pt', lineHeight: 1 }}>{gpa(1)}</span>
                  <span style={{ fontSize: 7.4, letterSpacing: '0.14em', fontWeight: 800, marginTop: 3 }}>{t('education.gpa.label')} / 4.00</span>
                </div>
              </div>
              <p style={{ fontSize: '10pt', lineHeight: 1.55, marginTop: '7mm', color: '#e5e5e5' }}>{t('education.1.desc')}</p>
              <Bullets text={list(4).map((h) => t(`education.1.h${h}`)).filter(Boolean).join('|')} size="9.6pt" color="#e5e5e5" />
            </div>
            <div style={{ background: `linear-gradient(160deg, ${EM} 0%, ${EMD} 100%)`, borderRadius: '6mm', padding: '10mm', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 800, color: INK }}>{t('awards.label')}</p>
              <div style={{ background: '#fff', padding: '1.6mm', borderRadius: '2mm', marginTop: 10 }}><Photo src="/galeri/cert-1.jpg" w="100%" h="48mm" fit="contain" /></div>
              <h3 style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 700, lineHeight: 1.15, textTransform: 'uppercase', marginTop: 10 }}>{t('award.1.title')}</h3>
              <p style={{ fontSize: '10pt', lineHeight: 1.45, marginTop: 6, color: '#fff', fontWeight: 700 }}>{t('award.1.issuer')}</p>
              <p style={{ fontSize: '8.4pt', lineHeight: 1.45, marginTop: 4, color: '#fff' }}>{t('award.1.desc')}</p>
            </div>
          </div>
        </div>
      </Page>

      {/* 4–7. Praktik klinis */}
      {cfg.halamanPraktik.map((group, g) => {
        const dark = g % 2 === 1
        const tone: Tone = dark ? 'green' : 'paper'
        const narrow = group.length > 2
        return (
          <Page key={g} n={4 + g} tone={tone}>
            <div style={{ position: 'relative' }}>
              <Head tone={tone} label={t('work.label')} title={t('work.title')} sub={g === 0 ? t('work.subtitle') : `${g + 1} / ${cfg.halamanPraktik.length}`} />
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${group.length}, 1fr)`, gap: narrow ? '8mm' : '11mm', marginTop: '7mm' }}>
                {group.map((i) => (
                  <div key={i}>
                    <PracticePhotos n={i} count={cfg.praktik[i - 1]} label={t(`work.${i}.sub`)} />
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4mm', marginTop: 10 }}>
                      <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '12pt', background: dark ? EM : INK, color: dark ? INK : '#fff', borderRadius: 99, padding: '0.4mm 3.4mm' }}>{String(i).padStart(2, '0')}</span>
                      <p style={{ fontFamily: OSW, fontSize: narrow ? '11.5pt' : '14pt', fontWeight: 600, color: dark ? EMB : G }}>{dash(t(`work.${i}.period`))}</p>
                    </div>
                    <h3 style={{ fontFamily: OSW, fontSize: narrow ? '15pt' : '18pt', fontWeight: 700, lineHeight: 1.1, textTransform: 'uppercase', marginTop: 5 }}>{t(`work.${i}.inst`)}</h3>
                    <p style={{ fontSize: '8.8pt', fontWeight: 700, color: dark ? '#a7f3d0' : MUTED, marginTop: 3, lineHeight: 1.35 }}>{t(`work.${i}.sub`)} · {t(`work.${i}.loc`)}</p>
                    <Bullets text={t(`work.${i}.desc`)} size={narrow ? '9pt' : '10pt'} color={dark ? '#ecfdf5' : '#222'} />
                    <p style={{ fontSize: '7.8pt', fontWeight: 700, color: dark ? EMB : G, marginTop: 5, lineHeight: 1.5 }}>{parts(t(`work.${i}.tags`)).join('  ·  ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </Page>
        )
      })}

      {/* 8. Kegiatan */}
      <Page n={TOTAL - 2} tone="dark">
        <div style={{ position: 'relative' }}>
          <Head tone="dark" label={t('org.label')} title={t('org.title')} sub={t('org.subtitle')} />
          {cfg.organisasi.map((o, k) => {
            const i = k + 1
            return (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '8mm', marginTop: '7mm', borderTop: `0.6mm solid ${EM}`, paddingTop: '5mm' }}>
                <div style={{ maxWidth: '88mm' }}>
                  {t(`org.${i}.period`) ? <p style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 700, color: EMB, lineHeight: 1.1 }}>{t(`org.${i}.period`)}</p> : null}
                  <h3 style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 700, marginTop: 5, lineHeight: 1.15, textTransform: 'uppercase' }}>{t(`org.${i}.inst`)}</h3>
                  <p style={{ fontSize: '8.8pt', fontWeight: 700, color: '#a7f3d0', marginTop: 4, lineHeight: 1.4 }}>{t(`org.${i}.role`)} · {t(`org.${i}.loc`)}</p>
                  <Bullets text={t(`org.${i}.desc`)} size="9.6pt" color="#ecfdf5" />
                </div>
                <div style={{ display: 'flex', gap: '4mm', alignItems: 'flex-start' }}>
                  {list(o.foto).map((m) => (
                    <Photo key={m} src={`/galeri/org-${i}-${m}.jpg`} w="84mm" h="60mm" pos={i === 2 && m === 2 ? 'center 70%' : 'center'} style={{ borderRadius: '4mm' }} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Page>

      {/* Kemampuan & bidang praktik */}
      <Page n={TOTAL - 1} tone="paper">
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '122mm 1fr', gap: '12mm', height: '100%' }}>
          <div style={{ background: INK, color: '#fff', borderRadius: '6mm', padding: '9mm' }}>
            <Label c={EMB}>{t('skills.label')}</Label>
            <Title>{t('skills.title')}</Title>
            <p style={{ fontSize: '12.5pt', lineHeight: 1.5, marginTop: 10, fontWeight: 600, color: '#f0f0f0' }}>{t('skills.desc')}</p>
            {list(2).map((i) => (
              <div key={i} style={{ marginTop: '8mm' }}>
                <p style={{ fontSize: 8.2, letterSpacing: '0.18em', fontWeight: 800, color: EMB }}>{t(`skills.card${i}.tag`)}</p>
                <p style={{ fontSize: '10.4pt', lineHeight: 1.5, marginTop: 6, color: '#bdbdbd' }}>{t(`skills.card${i}.desc`)}</p>
                <p style={{ fontSize: '10pt', lineHeight: 1.75, marginTop: 6, fontWeight: 700 }}>
                  {parts(t(`skills.card${i}.tags`)).map((s, k) => <span key={s}>{k ? <span style={{ color: EM }}>  /  </span> : null}{s}</span>)}
                </p>
              </div>
            ))}
          </div>
          <div>
            <Label>{t('personal.soft.label')}</Label>
            <Title size="24pt">{t('personal.soft.title')}</Title>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6mm 7mm', marginTop: '6mm' }}>
              {list(cfg.kemampuanPersonal).map((i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <Outline size="28pt" color={EM} style={{ position: 'absolute', right: 0, top: '-2mm' }}>{String(i).padStart(2, '0')}</Outline>
                  <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.2, maxWidth: '46mm', minHeight: '11mm' }}>{t(`personal.soft.${i}.t`)}</p>
                  <p style={{ fontSize: '8.6pt', lineHeight: 1.46, color: '#333', borderTop: `2px solid ${EM}`, paddingTop: 3 }}>{t(`personal.soft.${i}.d`)}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '8mm', background: EM, color: INK, borderRadius: '5mm', padding: '5mm 7mm' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800 }}>{t('personal.hard.label')}</p>
              {list(cfg.bidangPraktik).map((i) => (
                <div key={i} style={{ marginTop: 6 }}>
                  <p style={{ fontFamily: OSW, fontSize: '12.5pt', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1.15 }}>{t(`personal.sw.${i}.n`)}</p>
                  <p style={{ fontSize: '8.2pt', fontWeight: 600, marginTop: 1 }}>{t(`personal.sw.${i}.d`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* Kontak */}
      <Page n={TOTAL} tone="dark">
        <div style={{ position: 'absolute', right: '-10mm', bottom: '-34mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.6) 0%, rgba(16,185,129,.16) 50%, rgba(16,185,129,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <Label c={EMB}>{t('contact.label')}</Label>
          <div style={{ width: '236mm', marginTop: 6 }}><Giant text={t('contact.title').toUpperCase()} id="gct" em={165} fade={1} /></div>
          <p style={{ fontSize: '11.5pt', lineHeight: 1.5, marginTop: 10, maxWidth: '128mm', fontWeight: 700 }}>{t('contact.tagline')}</p>
          <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 6, maxWidth: '128mm', color: '#cfcfcf' }}>{t('contact.subtitle')}</p>
          <div style={{ marginTop: '9mm', width: '132mm', display: 'grid', gap: '3mm' }}>
            {[
              ['EMAIL', cfg.email],
              ['WHATSAPP', cfg.telepon],
              ['LINKEDIN', cfg.linkedin],
              [t('contact.location'), cfg.kota],
            ].filter(([, v]) => v).map(([k, v], idx) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '28mm 1fr', alignItems: 'center', border: `1px solid ${EM}`, borderRadius: 99, padding: '2.6mm 6mm', background: idx === 0 ? EM : 'rgba(255,255,255,.04)', color: idx === 0 ? INK : '#fff' }}>
                <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{k}</p>
                <p style={{ fontSize: '12pt', fontWeight: 700 }}>{v}</p>
              </div>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', right: '10mm', bottom: '-6.4mm', height: '112mm', width: 'auto' }} />
        </div>
      </Page>
    </div>
  )
}
