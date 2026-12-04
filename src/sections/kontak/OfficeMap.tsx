/** Peta kantor pemasaran: garis jalan tipis abu dan satu penanda, tanpa label atau merek. */
export function OfficeMap({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="absolute inset-0">
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        <rect width="800" height="600" fill="#ECEDEF" />
        {/* Blok bangunan samar */}
        <g fill="#E4E5E7">
          <rect x="70" y="60" width="140" height="90" />
          <rect x="250" y="40" width="110" height="120" />
          <rect x="530" y="70" width="150" height="80" />
          <rect x="90" y="420" width="160" height="110" />
          <rect x="560" y="390" width="130" height="140" />
          <rect x="300" y="430" width="120" height="90" />
        </g>
        {/* Jalan lingkungan */}
        <g fill="none" stroke="#D4D5D8" strokeWidth="1.5">
          <path d="M0 110h800M0 470h800M140 0v600M470 0v600M650 0v600" />
          <path d="M0 200c120 10 220 40 300 90M520 300c60 50 140 70 280 70M220 600c20-80 70-140 140-180M600 0c-10 60-40 110-90 150" />
          <path d="M140 330h120M560 220v-110M300 160v80M650 300h150" />
        </g>
        {/* Jalan utama */}
        <g fill="none" stroke="#C4C6CA" strokeLinecap="round">
          <path d="M-20 400C160 380 300 330 384 252S600 120 820 96" strokeWidth="5" />
          <path d="M360 -20c10 110 20 190 24 272s-6 200-30 368" strokeWidth="3.5" />
          <path d="M0 290c160-6 300-20 384-38" strokeWidth="2.5" />
        </g>
      </svg>
      {/* Penanda kantor */}
      <span aria-hidden="true" className="pin absolute top-[42%] left-[48%] size-4 bg-ink" />
    </div>
  )
}
