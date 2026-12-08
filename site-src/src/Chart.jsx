/*
  Figure 2, redrawn for the dark page. Geometry and values are identical to the
  previous version (blank-corrected Em600, Ex300; scale 0-60,000 over 260 px).
  Bars are authored at their final geometry. The grow-in is done by the scroll
  timeline animating y/height attributes, so if script never runs the chart is
  already correct. Rects use the class "cbar", never "bar".
*/
export default function Chart() {
  return (
    <figure className="figframe" id="chartfig" data-reveal>
      <svg viewBox="0 0 900 400" role="img"
        aria-label="Grouped bar chart of blank-corrected fluorescence at excitation 300 nanometres and emission 600 nanometres. With no copper both buffer and GST-MT2A give essentially no signal. At 50 micromolar copper, buffer gives 3,902 and GST-MT2A gives 29,615. At 100 micromolar copper, buffer gives 10,640 and GST-MT2A gives 55,196.">
        <g fontFamily="Inter Variable, Inter, system-ui, sans-serif">
          <line x1="104" y1="40" x2="104" y2="300" stroke="#3A2F27" strokeWidth="1.5" />
          <line x1="104" y1="300" x2="856" y2="300" stroke="#7A6C60" strokeWidth="1.5" />
          <g stroke="#2A221C" strokeWidth="1">
            {[256.7, 213.3, 170, 126.7, 83.3, 40].map((y) => <line key={y} x1="104" y1={y} x2="856" y2={y} />)}
          </g>
          <g fill="#9C8F84" fontSize="11.5" textAnchor="end">
            {[['0', 304], ['10,000', 260.7], ['20,000', 217.3], ['30,000', 174], ['40,000', 130.7], ['50,000', 87.3], ['60,000', 44]].map(([t, y]) => (
              <text key={t} x="94" y={y}>{t}</text>
            ))}
          </g>
          <text x="30" y="178" fill="#C9BDB2" fontSize="12.5" fontWeight="600" transform="rotate(-90 30 178)" textAnchor="middle">Blank-corrected fluorescence (a.u.)</text>

          <rect x="160" y="298" width="62" height="2" fill="#6E625A" />
          <rect x="232" y="298" width="62" height="2" fill="#6E625A" />
          <text x="227" y="324" fill="#E8DFD6" fontSize="13" textAnchor="middle" fontWeight="600">0 µM Cu</text>
          <text x="227" y="342" fill="#9C8F84" fontSize="11" textAnchor="middle">no signal from either</text>

          <rect className="cbar" x="400" y="283.1" width="62" height="16.9" rx="2" fill="#6E625A" />
          <rect className="cbar" x="472" y="171.4" width="62" height="128.6" rx="2" fill="url(#cuGrad)" />
          <text className="vlab" x="431" y="276" fill="#C9BDB2" fontSize="11.5" textAnchor="middle">3,902</text>
          <text className="vlab" x="503" y="164" fill="#F6B068" fontSize="12" textAnchor="middle" fontWeight="700">29,615</text>
          <text x="467" y="324" fill="#E8DFD6" fontSize="13" textAnchor="middle" fontWeight="600">50 µM Cu</text>

          <rect className="cbar" x="640" y="253.9" width="62" height="46.1" rx="2" fill="#6E625A" />
          <rect className="cbar" x="712" y="60.8" width="62" height="239.2" rx="2" fill="url(#cuGrad)" />
          <text className="vlab" x="671" y="247" fill="#C9BDB2" fontSize="11.5" textAnchor="middle">10,640</text>
          <text className="vlab" x="743" y="53" fill="#F6B068" fontSize="12" textAnchor="middle" fontWeight="700">55,196</text>
          <text x="707" y="324" fill="#E8DFD6" fontSize="13" textAnchor="middle" fontWeight="600">100 µM Cu</text>

          <g className="call">
            <line x1="790" y1="60.8" x2="826" y2="60.8" stroke="#D98C4A" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="790" y1="253.9" x2="826" y2="253.9" stroke="#D98C4A" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="826" y1="60.8" x2="826" y2="253.9" stroke="#D98C4A" strokeWidth="1.4" />
            <text x="840" y="160" fill="#F6B068" fontSize="15" fontWeight="700">5.2×</text>
          </g>

          <rect x="160" y="366" width="13" height="13" rx="2" fill="#6E625A" />
          <text x="181" y="377" fill="#C9BDB2" fontSize="12.5">Buffer + copper (no protein)</text>
          <rect x="400" y="366" width="13" height="13" rx="2" fill="#D98C4A" />
          <text x="421" y="377" fill="#C9BDB2" fontSize="12.5">GST-MT2A + copper</text>
        </g>
        <defs>
          <linearGradient id="cuGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F6B068" />
            <stop offset="1" stopColor="#B06A32" />
          </linearGradient>
        </defs>
      </svg>
      <figcaption>
        <strong>Figure 2. Copper signal appears only when GST-MT2A is in the well.</strong>{' '}
        Blank-corrected fluorescence, excitation 300&nbsp;nm, emission 600&nbsp;nm. Nine conditions
        were run — deionised water, buffer, and GST-MT2A, each with 0, 50 and
        100&nbsp;µM CuSO₄ — two wells per condition, every value corrected against
        buffer with no copper. The middle row is the whole point of the design: without buffer-plus-copper
        as a control, nothing could be attributed to the protein. Doubling copper from 50 to
        100&nbsp;µM nearly doubles the signal. Assay run by Dongju An, Ph.D., 2 November 2026;
        chart drawn in code by the team from the underlying data sheet, not generated.
      </figcaption>
    </figure>
  )
}
