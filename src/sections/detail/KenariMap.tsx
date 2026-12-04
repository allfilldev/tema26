/**
 * Peta ilustrasi Tembalang dengan pin Graha Kenari dan rute ke tujuan utama (PRD 10).
 * Garis tipis abu, tanpa label merek. Skala tidak sebenarnya.
 */
export function KenariMap({ className }: { className?: string }) {
  const label = 'font-mono text-[11px]'
  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-labelledby="peta-kenari-judul"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <title id="peta-kenari-judul">
        Peta ilustrasi lokasi Graha Kenari di Tembalang dengan rute ke gerbang tol, kampus, rumah sakit, pusat belanja, Simpang Lima, dan bandara
      </title>
      <rect width="600" height="600" fill="#ECEDEF" />

      {/* Blok permukiman samar */}
      <g fill="#E3E4E7">
        <rect x="40" y="60" width="120" height="80" />
        <rect x="190" y="40" width="90" height="110" />
        <rect x="420" y="70" width="130" height="90" />
        <rect x="60" y="400" width="140" height="100" />
        <rect x="410" y="420" width="120" height="120" />
        <rect x="230" y="470" width="110" height="80" />
      </g>

      {/* Sungai */}
      <path d="M-10 250 C 80 230, 120 300, 210 290 S 330 220, 380 260 S 470 340, 610 320" fill="none" stroke="#D4D8DD" strokeWidth="10" />

      {/* Jalan lingkungan */}
      <g fill="none" stroke="#D0D1D4" strokeWidth="1">
        <path d="M0 180 H600" />
        <path d="M0 380 H600" />
        <path d="M120 0 V600" />
        <path d="M480 0 V600" />
        <path d="M200 380 L 260 600" />
        <path d="M320 0 L 300 180" />
        <path d="M40 520 H 400" />
        <path d="M380 60 H 600" />
      </g>

      {/* Jalan utama */}
      <g fill="none" stroke="#B5B7BB" strokeWidth="2">
        <path d="M0 470 C 140 440, 220 360, 330 330 S 520 300, 600 230" />
        <path d="M250 600 C 270 500, 300 420, 330 330 S 360 160, 400 0" />
      </g>

      {/* Jalan tol */}
      <path d="M0 110 C 160 120, 300 80, 440 120 S 560 170, 600 160" fill="none" stroke="#9A9DA2" strokeWidth="3.5" />
      <path d="M0 110 C 160 120, 300 80, 440 120 S 560 170, 600 160" fill="none" stroke="#ECEDEF" strokeWidth="1" strokeDasharray="6 6" />

      {/* Rute dari proyek */}
      <g fill="none" stroke="#0A0A0A" strokeWidth="1.25" strokeDasharray="4 4">
        <path d="M312 264 C 320 200, 350 150, 372 112" />
        <path d="M312 264 C 260 250, 230 230, 196 210" />
        <path d="M312 264 C 380 270, 420 280, 452 300" />
      </g>

      {/* Titik tujuan */}
      <g fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.25">
        <circle cx="372" cy="112" r="5" />
        <circle cx="196" cy="210" r="5" />
        <circle cx="452" cy="300" r="5" />
        <circle cx="168" cy="430" r="5" />
      </g>
      <g fill="#5C5F64" stroke="#ECEDEF" strokeWidth="3" paintOrder="stroke" strokeLinejoin="round" className={label}>
        <text x="384" y="100">Gerbang tol</text>
        <text x="96" y="200">Kampus</text>
        <text x="462" y="316">Rumah sakit</text>
        <text x="180" y="446">Pusat belanja</text>
        <text x="24" y="584">ke Simpang Lima, 20 menit</text>
        <text x="400" y="34">ke Bandara, 35 menit</text>
      </g>

      {/* Pin proyek */}
      <rect x="304" y="256" width="16" height="16" fill="#0A0A0A" />
      <rect x="298" y="250" width="28" height="28" fill="none" stroke="#0A0A0A" strokeWidth="1" />
      <text x="334" y="270" fill="#0A0A0A" stroke="#ECEDEF" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" className="text-[13px]">
        Graha Kenari
      </text>
    </svg>
  )
}
