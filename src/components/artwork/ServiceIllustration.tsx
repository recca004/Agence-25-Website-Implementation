import { useTheme } from '../../context/ThemeContext';
import { ServiceId } from '../../data/services';

interface Props {
  service: ServiceId;
  size?: 'compact' | 'standard' | 'hero';
  className?: string;
}

export function ServiceIllustration({ service, size = 'standard', className = '' }: Props) {
  const { theme } = useTheme();
  const light = theme === 'light';
  const a = light ? '#006DAA' : '#56C4FF';
  const b = light ? '#0693E3' : '#25A4F0';
  const fill = light ? 'rgba(6,147,227,.10)' : 'rgba(6,147,227,.15)';
  const soft = light ? 'rgba(0,109,170,.08)' : 'rgba(86,196,255,.08)';
  const stroke = { stroke: a, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'square' as const };
  const dots = [[26,20],[74,14],[130,22],[202,18],[242,42],[34,104],[226,112]].map(([x,y],i)=>(
    <circle key={i} cx={x} cy={y} r={i%2?1.5:2.1} fill={i%2?b:a} opacity={light?0.45:0.65}/>
  ));
  const frame = (x:number,y:number,w:number,h:number,active=false)=>(
    <rect x={x} y={y} width={w} height={h} fill={active?fill:soft} stroke={active?a:b} strokeWidth="1.4"/>
  );
  const detail = size === 'compact' ? 0.72 : 1;
  return (
    <svg viewBox="0 0 280 170" className={`w-full h-auto block ${className}`} aria-hidden="true" focusable="false" data-service-illustration={service}>
      {service==='web-design' && <>
        {frame(26,24,158,104,true)}<path d="M26 42H184" {...stroke}/>
        <rect x="42" y="55" width="64" height="10" fill={b} opacity=".7"/><rect x="42" y="75" width="118" height="8" fill={a} opacity=".28"/><rect x="42" y="91" width="82" height="8" fill={a} opacity=".22"/><rect x="42" y="108" width="38" height="10" fill={b} opacity=".55"/>
        {frame(194,58,54,82)}<path d="M194 72H248" {...stroke}/><rect x="203" y="82" width="32" height="7" fill={b} opacity=".7"/><rect x="203" y="98" width="28" height="5" fill={a} opacity=".3"/>
        <path d="M184 82H194M221 24V58" {...stroke} strokeDasharray="3 4"/>{detail>.8&&dots}
      </>}
      {service==='online-booking' && <>
        {frame(28,22,150,116,true)}<path d="M28 48H178" {...stroke}/>
        {[0,1,2,3].map(r=>[0,1,2,3,4].map(c=><rect key={`${r}${c}`} x={43+c*26} y={60+r*17} width="15" height="9" fill={(r===1&&c===2)?b:a} opacity={(r===1&&c===2)?.9:.22}/>))}
        {frame(190,64,58,50)}<path d="M205 91l10 10 20-23" stroke={b} strokeWidth="4" fill="none"/>
        <path d="M110 138C135 153 190 139 219 114" {...stroke} strokeDasharray="4 4"/>{detail>.8&&dots}
      </>}
      {service==='e-commerce' && <>
        {frame(24,26,112,104,true)}<path d="M24 48H136" {...stroke}/>
        {[0,1,2].map(i=><rect key={i} x={38+i*30} y="61" width="22" height="22" fill={i===1?b:a} opacity={i===1?.75:.25}/>)}
        <rect x="38" y="96" width="72" height="7" fill={a} opacity=".25"/><rect x="38" y="111" width="48" height="7" fill={a} opacity=".2"/>
        {frame(160,48,78,66)}<path d="M172 68h44M176 80h34" {...stroke}/><circle cx="178" cy="101" r="5" fill={b}/><circle cx="214" cy="101" r="5" fill={b}/>
        <path d="M136 82H160M199 114v20h28" {...stroke} strokeDasharray="4 4"/>{frame(214,126,38,24)}<path d="M223 138h20" {...stroke}/>{detail>.8&&dots}
      </>}
      {service==='ai-automation' && <>
        {frame(20,66,54,42,true)}<path d="M33 80h28M33 94h20" {...stroke}/>
        {frame(112,56,62,62,true)}<circle cx="143" cy="87" r="17" fill={soft} stroke={b} strokeWidth="1.5"/>
        <path d="M74 87H112" {...stroke}/><path d="M174 72C205 50 224 48 246 34M174 88H246M174 104C205 126 224 128 246 142" {...stroke}/>
        {frame(216,20,42,28)}{frame(216,74,42,28)}{frame(216,128,42,28)}
        <circle cx="98" cy="87" r="3" fill={b}/><circle cx="195" cy="88" r="3" fill={b}/><path d="M128 122h30l8-12" {...stroke} strokeDasharray="3 4"/>{frame(128,112,30,18)}<path d="M135 121l4 4 9-10" stroke={b} strokeWidth="2" fill="none"/>{dots}
      </>}
      {service==='maintenance' && <>
        {frame(30,28,142,102,true)}<path d="M30 50H172" {...stroke}/>
        <path d="M48 103l18-24 17 16 22-34 18 21 22-13" {...stroke} strokeWidth="2.4"/><circle cx="48" cy="103" r="4" fill={b}/><circle cx="105" cy="61" r="4" fill={b}/><circle cx="145" cy="69" r="4" fill={b}/>
        <path d="M216 54l28 10v27c0 22-13 36-28 43-15-7-28-21-28-43V64z" fill={soft} stroke={a} strokeWidth="1.7"/><path d="M204 88l9 9 18-22" stroke={b} strokeWidth="4" fill="none"/>
        <path d="M172 84H188" {...stroke} strokeDasharray="4 4"/><circle cx="101" cy="145" r="18" fill="none" stroke={a} strokeOpacity=".35"/><path d="M101 132v13l9 7" {...stroke}/><path d="M48 119h62" {...stroke} strokeDasharray="3 4" opacity=".65"/><rect x="48" y="113" width="10" height="10" fill={b} opacity=".55"/><rect x="72" y="113" width="10" height="10" fill={a} opacity=".38"/><rect x="96" y="113" width="10" height="10" fill={b} opacity=".55"/>{detail>.8&&dots}
      </>}
    </svg>
  );
}
