'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-emerald-600', 'bg-blue-600', 'bg-teal-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-teal-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Medikal Bedah & Gawat Darurat", en: "Medical-Surgical & Emergency Nursing" },
    description: { id: "Asuhan di Pusat Jantung Terpadu serta pengkajian awal dan observasi di IGD.", en: "Care at the Integrated Heart Center plus initial assessment and observation in the Emergency Department." },
    framework: "RSUP ADAM MALIK MEDAN 2026",
    techStack: ["Emergency", "Vital Signs"],
  },
  {
    number: "02",
    title: { id: "Keperawatan Komunitas (KKN)", en: "Community Nursing (KKN)" },
    description: { id: "Pengkajian kesehatan masyarakat serta kegiatan promotif dan preventif di desa.", en: "Community health assessment with promotive and preventive village activities." },
    framework: "DESA BANYUMAS, STABAT 2026",
    techStack: ["Community", "Prevention"],
  },
  {
    number: "03",
    title: { id: "Keperawatan Luka", en: "Wound Care Nursing" },
    description: { id: "Asuhan di ICU dewasa dan ICU bedah saraf: pengkajian luka dan pemantauan pasien kritis.", en: "Care in adult and neurosurgical ICUs: wound assessment and critical patient monitoring." },
    framework: "RSUP ADAM MALIK MEDAN 2025",
    techStack: ["ICU", "Wound Care"],
  },
  {
    number: "04",
    title: { id: "Keperawatan Gerontik & Keluarga", en: "Gerontic & Family Nursing" },
    description: { id: "Pengkajian kesehatan lansia dan keluarga serta edukasi sesuai kebutuhan.", en: "Health assessment of older adults and families with needs-based education." },
    framework: "UPT PUSKESMAS SUNGGAL 2025",
    techStack: ["Gerontic", "Family"],
  },
  {
    number: "05",
    title: { id: "Keperawatan Jiwa", en: "Mental Health Nursing" },
    description: { id: "Komunikasi terapeutik, pengkajian status mental, dan pemantauan perilaku.", en: "Therapeutic communication, mental status assessment, and behaviour monitoring." },
    framework: "RSJ PROF. DR. M. ILDREM 2025",
    techStack: ["Mental Health", "Communication"],
  },
  {
    number: "06",
    title: { id: "Keperawatan Medikal Bedah", en: "Medical-Surgical Nursing" },
    description: { id: "Asuhan pasien pasca operasi di ruang rawat inap.", en: "Care for post-operative inpatients." },
    framework: "RSUD HAJI MEDAN 2025",
    techStack: ["Inpatient", "Post-Op"],
  },
  {
    number: "07",
    title: { id: "Keperawatan Maternitas & Anak", en: "Maternity & Paediatric Nursing" },
    description: { id: "Membantu perawatan ibu dan bayi serta mengobservasi kondisi anak.", en: "Assisting mother and baby care and observing children’s condition." },
    framework: "RSUD HAJI MEDAN 2025",
    techStack: ["Maternity", "Paediatrics"],
  },
  {
    number: "08",
    title: { id: "Keperawatan Dasar", en: "Fundamental Nursing" },
    description: { id: "Pengkajian pasien, pemenuhan kebutuhan dasar, dan keselamatan pasien.", en: "Patient assessment, basic needs, and patient safety." },
    framework: "RSUD HAJI MEDAN 2024",
    techStack: ["Basic Skills", "Safety"],
  },
  {
    number: "09",
    title: { id: "Keperawatan Dasar", en: "Fundamental Nursing" },
    description: { id: "Keterampilan dasar keperawatan di ruang rawat inap dan UGD.", en: "Basic nursing skills on inpatient wards and in the Emergency Unit." },
    framework: "RS DELIA BINJAI 2024",
    techStack: ["Inpatient", "Emergency"],
  },
  {
    number: "10",
    title: { id: "Kegiatan KKN Desa Banyumas", en: "KKN Activities in Banyumas Village" },
    description: { id: "Maulid Nabi, senam bersama ibu-ibu PKK, dan kerja bakti.", en: "Prophet’s Birthday event, exercise with the PKK women’s group, and community clean-up." },
    framework: "STABAT 2026",
    techStack: ["Community", "KKN"],
  },
  {
    number: "11",
    title: { id: "Penyuluhan & Cek Kesehatan Gratis", en: "Health Education & Free Health Checks" },
    description: { id: "Penyuluhan cuci tangan 6 langkah dan sikat gigi, serta cek kesehatan gratis.", en: "Six-step handwashing and toothbrushing education, and free health checks." },
    framework: "KEGIATAN MAHASISWA",
    techStack: ["Education", "Screening"],
  },
  {
    number: "12",
    title: { id: "Basic Trauma Cardiac Life Support (BTCLS)", en: "Basic Trauma Cardiac Life Support (BTCLS)" },
    description: { id: "Pelatihan kegawatdaruratan trauma dan jantung.", en: "Trauma and cardiac emergency training." },
    framework: "CENDEKIA INDONESIA TRAINING CENTER 2026",
    techStack: ["BTCLS", "Training"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'NURSING CLINICAL PORTFOLIO' : 'PORTOFOLIO KLINIS KEPERAWATAN'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Clinical Practice, Activities & Training' : 'Praktik Klinis, Kegiatan & Pelatihan'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A record of nine nursing practice periods, community activities, and BTCLS training.'
            : 'Rekam jejak sembilan periode praktik keperawatan, kegiatan lapangan, dan pelatihan BTCLS.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
