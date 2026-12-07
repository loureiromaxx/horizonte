export default function ComparasionChart() {
  return (
    <div className="mb-5 rounded-[14px] border border-line bg-paper-dark p-4">
        <svg className="block h-auto w-full" viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exemplo com duas linhas: o plano atual e a sua simulação com aporte maior">
            <line x1="76" x2="430" y1="192" y2="192" stroke="#D6DFE3"/>
            <text x="66" y="196" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 0</text>
            <line x1="76" x2="430" y1="133" y2="133" stroke="#D6DFE3"/>
            <text x="66" y="137" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 500 mil</text>
            <line x1="76" x2="430" y1="75" y2="75" stroke="#D6DFE3"/>
            <text x="66" y="79" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 1 mi</text>
            <line x1="76" x2="430" y1="16" y2="16" stroke="#D6DFE3"/>
            <text x="66" y="20" textAnchor="end" fontSize="11" fill="#5B6E77">R$ 1,5 mi</text>
            <text x="76" y="232" textAnchor="middle" fontSize="11" fill="#5B6E77">Hoje</text>
            <text x="165" y="232" textAnchor="middle" fontSize="11" fill="#5B6E77">10 anos</text>
            <text x="253" y="232" textAnchor="middle" fontSize="11" fill="#5B6E77">20 anos</text>
            <text x="342" y="232" textAnchor="middle" fontSize="11" fill="#5B6E77">30 anos</text>
            <text x="430" y="232" textAnchor="middle" fontSize="11" fill="#5B6E77">40 anos</text>
            <line x1="76" x2="430" y1="58" y2="58" stroke="#F0A33B" strokeWidth="2" strokeDasharray="7 5"/>
            <text x="84" y="50" fontSize="12" fontWeight="700" fill="#B87410">Meta: R$ 1,14 mi</text>
            <clipPath id="c460"><rect x="76" y="16" width="354" height="176"/></clipPath>
            <g clipPath="url(#c460)">
                <path d="M76 192 Q200 180 345 58 T430 -30" fill="none" stroke="#1D5B78" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="352" cy="58" r="15" fill="#F0A33B" fillOpacity="0.25"/>
                <circle cx="352" cy="58" r="8" fill="#F0A33B" stroke="#fff" strokeWidth="2.5"/>
                <path d="M76 192 Q180 170 295 58 T430 -70" fill="none" stroke="#2B8A68" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 5"/>
                <circle cx="298" cy="58" r="15" fill="#F0A33B" fillOpacity="0.25"/>
                <circle cx="298" cy="58" r="8" fill="#F0A33B" stroke="#fff" strokeWidth="2.5"/>
            </g>
        </svg>

        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-mut">
            <span><i className="mr-1.5 inline-block h-1 w-3 rounded-sm bg-sea align-middle"></i>Plano atual (R$ 1.200 por mês)</span>
            <span><i className="mr-1.5 inline-block h-1 w-3 rounded-sm bg-[#2B8A68] align-middle"></i>Sua simulação (R$ 1.800 por mês)</span>
        </div>
    </div>
  );
}