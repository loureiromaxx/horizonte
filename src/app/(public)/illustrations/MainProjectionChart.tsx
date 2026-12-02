export default function MainProjectionChart() {
    return (
        <svg className="block h-auto w-full" viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exemplo de evolução do patrimônio até a meta, em valores de hoje">
          <line x1="76" x2="610" y1="252" y2="252" stroke="#D6DFE3"/>
          <text x="66" y="256" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 0</text>
          <line x1="76" x2="610" y1="173" y2="173" stroke="#D6DFE3"/>
          <text x="66" y="177" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 1 mi</text>
          <line x1="76" x2="610" y1="95" y2="95" stroke="#D6DFE3"/>
          <text x="66" y="99" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 2 mi</text>
          <text x="76" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">Hoje</text>
          <text x="135" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">5 anos</text>
          <text x="195" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">10 anos</text>
          <text x="254" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">15 anos</text>
          <text x="313" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">20 anos</text>
          <text x="373" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">25 anos</text>
          <text x="432" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">30 anos</text>
          <text x="491" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">35 anos</text>
          <text x="551" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">40 anos</text>
          <text x="610" y="292" textAnchor="middle" fontSize="11" fill="#5B6E77">45 anos</text>
          <line x1="76" x2="610" y1="162" y2="162" stroke="#F0A33B" strokeWidth="2" strokeDasharray="7 5"/>
          <text x="84" y="154" fontSize="12" fontWeight="700" fill="#B87410">Meta: R$ 1,14 mi</text>
          <clipPath id="c640"><rect x="76" y="16" width="534" height="252"/></clipPath>
          <g clipPath="url(#c640)">
            <path d="M76 252 Q250 240 440 162 T610 16" fill="#1D5B78" fillOpacity="0.10"/>
            <path d="M76 252 Q250 240 440 162 T610 16" fill="none" stroke="#1D5B78" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="446" cy="162" r="15" fill="#F0A33B" fillOpacity="0.25"/>
            <circle cx="446" cy="162" r="8" fill="#F0A33B" stroke="#fff" strokeWidth="2.5"/>
          </g>
        </svg>
    );
}