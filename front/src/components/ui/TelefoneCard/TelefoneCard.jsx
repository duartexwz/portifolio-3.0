import './TelefoneCard.css'

export function CardFitLife() {
  return (
    <div className="card-desenho">
      <svg
        width="130"
        height="220"
        viewBox="0 0 130 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="4" width="122" height="212" rx="22" fill="#121417" stroke="#1E2025" strokeWidth="4" />
        <rect x="52" y="14" width="26" height="3" rx="1.5" fill="#2A2D34" />
        
        <rect x="20" y="28" width="32" height="4" rx="2" fill="#E4E4E7" />
        <circle cx="106" cy="30" r="3" fill="#E31E24" />

        <circle cx="65" cy="76" r="24" stroke="#282B32" strokeWidth="6" />
        <circle
          cx="65"
          cy="76"
          r="24"
          stroke="#E31E24"
          strokeWidth="6"
          strokeDasharray="150.8"
          strokeDashoffset="42"
          strokeLinecap="round"
          transform="rotate(-90 65 76)"
        />
        <text x="65" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          72%
        </text>

        {/* Dois blocos médios */}
        <rect x="20" y="114" width="42" height="20" rx="6" fill="#252830" />
        <rect x="68" y="114" width="42" height="20" rx="6" fill="#252830" />

        {/* Lista de 3 itens */}
        <rect x="20" y="144" width="90" height="14" rx="7" fill="#252830" />
        <circle cx="28" cy="151" r="3.5" fill="#E31E24" />

        <rect x="20" y="164" width="90" height="14" rx="7" fill="#252830" />
        <circle cx="28" cy="171" r="3.5" fill="#9CA3AF" />

        <rect x="20" y="184" width="90" height="14" rx="7" fill="#252830" />
        <circle cx="28" cy="191" r="3.5" fill="#9CA3AF" />
      </svg>

      <p className="card-titulo">Projeto: FitLife App</p>
    </div>
  );
}
