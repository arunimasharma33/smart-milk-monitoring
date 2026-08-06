import { useState } from 'react';

interface SystemModelTabProps {
  mlVerdict: 'good' | 'spoiled' | null;
}

const details: Record<string, { title: string; desc: string; color: string }> = {
  bigTank: { title: '🥛 Main Milk Storage Tank', desc: 'Large industrial milk storage tank (500L). Milk flows from here through a pipe to the smaller sample container for quality testing.', color: '#94a3b8' },
  smallTank: { title: '🧪 Sample Testing Container', desc: 'Smaller container where milk samples are analyzed. All 6 sensors are attached here to monitor quality parameters in real-time.', color: '#38bdf8' },
  ds18b20: { title: '🌡️ DS18B20 — Temperature Sensor', desc: 'Digital sensor with ±0.5°C accuracy. Uses OneWire protocol. Measures milk temperature (35-90°C). Connected via pin D2 with 4.7kΩ pull-up resistor.', color: '#f43f5e' },
  ph4502c: { title: '🧪 pH-4502C — pH Sensor', desc: 'Analog pH meter with BNC connector. Measures hydrogen ion concentration (0-14 pH). Normal milk: 6.5-6.8 pH. Spoiled: >7.0 pH. Connected to A0.', color: '#38bdf8' },
  mq4: { title: '💨 MQ-4 — Gas/Odor Sensor', desc: 'Semiconductor gas sensor detecting methane and gases from bacterial decomposition. Higher readings indicate spoilage. Connected to A1.', color: '#a78bfa' },
  tcs3200: { title: '🎨 TCS3200 — Color Sensor', desc: 'Photodiode array with current-to-frequency converter. Detects color changes in milk indicating spoilage. Connected via pins D3-D6.', color: '#fb923c' },
  sen0169: { title: '⚡ SEN0169 — Conductivity Sensor', desc: 'Analog conductivity sensor measuring ion concentration (3.5-6.5 mS/cm). Changes indicate bacterial growth. Connected to A2.', color: '#34d399' },
  ts300b: { title: '🔬 TS-300B — Turbidity Sensor', desc: 'Measures light scattering in liquid. Higher turbidity = more particles = potential spoilage. Connected to A3.', color: '#c084fc' },
  arduino: { title: '🔧 Arduino Uno R3 — Microcontroller', desc: 'ATmega328P with 14 digital I/O, 6 analog inputs. Reads sensors, processes data, runs ML model, controls actuators.', color: '#38bdf8' },
  ml: { title: '🧠 ML Model — Random Forest', desc: 'Random Forest classifier trained on 6 sensor features. Predicts milk quality as "Good" or "Spoiled" with high accuracy.', color: '#c084fc' },
  led: { title: '💡 RGB LED — Status Indicator', desc: 'GREEN = fresh & safe. RED (blinking) = spoiled. Connected via pins D9 (R), D10 (G), D11 (B) with 220Ω resistors.', color: '#f43f5e' },
  buzzer: { title: '🔔 Piezo Buzzer — Alarm', desc: 'Piezoelectric buzzer for audible alarm. Sounds continuous tone when spoilage detected. Connected to pin D7.', color: '#fbbf24' },
  dfplayer: { title: '🔊 DFPlayer Mini — Voice Module', desc: 'MP3 player with micro-SD card. Plays: "Warning: Milk quality has deteriorated. Do not consume." Connected via D4/D5.', color: '#34d399' },
};

const SystemModelTab = ({ mlVerdict }: SystemModelTabProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [dataFlowActive, setDataFlowActive] = useState(true);

  const spoiled = mlVerdict === 'spoiled';
  const fresh = mlVerdict === 'good';

  const hover = (id: string) => ({ onMouseEnter: () => setHoveredId(id), onMouseLeave: () => setHoveredId(null) });

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="glass-panel">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-foreground mb-1">3D System Architecture</h2>
          <p className="text-muted-foreground text-base">
            {mlVerdict === null
              ? 'Run a simulation to see actuator responses. Hover components for details.'
              : spoiled
                ? '🚨 Spoilage detected — actuators responding!'
                : '✅ Milk is fresh — actuators idle.'}
          </p>
        </div>

        {mlVerdict !== null && (
          <div className={`mb-4 px-4 py-3 rounded-xl border ${spoiled ? 'border-destructive/50 bg-destructive/10' : 'border-success/50 bg-success/10'}`}>
            <span className={`font-bold text-base ${spoiled ? 'text-destructive' : 'text-success'}`}>
              {spoiled ? '⚠️ SPOILAGE DETECTED — Actuators Active' : '✅ MILK FRESH — Actuators Idle'}
            </span>
          </div>
        )}

        <button
          onClick={() => setDataFlowActive(!dataFlowActive)}
          className="mb-6 px-5 py-2.5 rounded-xl font-semibold text-sm bg-muted/30 text-foreground border border-border hover:bg-muted/50 transition-all"
        >
          {dataFlowActive ? '⏸ Pause Data Flow' : '▶ Resume Data Flow'}
        </button>

        <div className="overflow-x-auto">
          <svg viewBox="0 0 1340 1000" className="w-full min-w-[1100px]" style={{ maxHeight: '1000px' }}
            fontFamily="'Outfit', system-ui, sans-serif"
            textRendering="geometricPrecision"
            shapeRendering="geometricPrecision"
          >
            <defs>
              <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
              </filter>
              <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
              </filter>
              <filter id="dshadow">
                <feDropShadow dx="2" dy="4" stdDeviation="5" floodColor="#000" floodOpacity="0.4" />
              </filter>
              <filter id="dshadow-light">
                <feDropShadow dx="1" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
              </filter>
              <linearGradient id="milkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="tankMetal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="tankMetal3d" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="30%" stopColor="#64748b" />
                <stop offset="70%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="pipeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="boardGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#065f46" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
              <linearGradient id="ledRedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#be123c" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="ledGreenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="ledOffGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#475569" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#334155" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="speakerCone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id="buzzerBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="pcbGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#065f46" />
                <stop offset="100%" stopColor="#064e3b" />
              </linearGradient>
              <pattern id="boardDots" width="8" height="8" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="0.7" fill="#059669" opacity="0.25" />
              </pattern>
            </defs>

            {/* === SECTION HEADERS === */}
            <text x="140" y="38" textAnchor="middle" fill="#94a3b8" fontSize="16" fontWeight="800" letterSpacing="3">MILK SUPPLY</text>
            <text x="570" y="58" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="800" letterSpacing="3">SENSORS</text>
            <text x="837" y="38" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="800" letterSpacing="3">PROCESSING</text>
            <text x="1170" y="38" textAnchor="middle" fill="#f43f5e" fontSize="16" fontWeight="800" letterSpacing="3">ACTUATORS</text>

            {/* ========== BIG MILK TANK (3D isometric) ========== */}
            <g {...hover('bigTank')} className="cursor-pointer" filter="url(#dshadow)">
              {/* Tank body with 3D shading */}
              <rect x="55" y="150" width="170" height="310" rx="12" fill="url(#tankMetal3d)" stroke="#94a3b8" strokeWidth="2" />
              {/* Top ellipse */}
              <ellipse cx="140" cy="150" rx="85" ry="22" fill="#64748b" stroke="#94a3b8" strokeWidth="2" />
              {/* Bottom ellipse */}
              <ellipse cx="140" cy="460" rx="85" ry="22" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
              {/* Milk inside */}
              <rect x="68" y="195" width="144" height="265" fill="url(#milkGrad)" opacity="0.5" />
              <ellipse cx="140" cy="195" rx="72" ry="17" fill="#f1f5f9" opacity="0.4" />
              {/* 3D highlight strip */}
              <rect x="60" y="200" width="7" height="180" rx="3" fill="#94a3b8" opacity="0.15" />
              <rect x="210" y="200" width="5" height="180" rx="2" fill="#1e293b" opacity="0.2" />
              {/* Tank legs */}
              <rect x="72" y="480" width="14" height="35" rx="3" fill="#475569" />
              <rect x="180" y="480" width="14" height="35" rx="3" fill="#475569" />
              <rect x="68" y="512" width="22" height="6" rx="2" fill="#334155" />
              <rect x="176" y="512" width="22" height="6" rx="2" fill="#334155" />
              {/* Labels */}
              <text x="140" y="320" textAnchor="middle" fill="#f8fafc" fontSize="16" fontWeight="800">MAIN</text>
              <text x="140" y="345" textAnchor="middle" fill="#f8fafc" fontSize="16" fontWeight="800">STORAGE</text>
              <text x="140" y="375" textAnchor="middle" fill="#cbd5e1" fontSize="13" fontWeight="600">500L Capacity</text>
              {hoveredId === 'bigTank' && <rect x="50" y="126" width="180" height="400" rx="14" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 4" style={{ animation: 'dashFlow 1s linear infinite' }} />}
            </g>

            {/* ========== PIPE (3D cylinder) ========== */}
            <g>
              <rect x="225" y="290" width="110" height="20" rx="10" fill="url(#pipeGrad)" stroke="#94a3b8" strokeWidth="1.5" />
              {/* 3D pipe highlight */}
              <rect x="230" y="293" width="100" height="6" rx="3" fill="#94a3b8" opacity="0.15" />
              {dataFlowActive && (
                <rect x="232" y="296" width="96" height="8" rx="4" fill="#f1f5f9" opacity="0.35">
                  <animate attributeName="opacity" values="0.15;0.55;0.15" dur="1.5s" repeatCount="indefinite" />
                </rect>
              )}
              <polygon points="328,300 345,290 345,310" fill="#94a3b8" opacity="0.6" />
              <text x="280" y="282" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">Milk Flow →</text>
            </g>

            {/* ========== SMALL SAMPLE CONTAINER (3D) ========== */}
            <g {...hover('smallTank')} className="cursor-pointer" filter="url(#dshadow)">
              <rect x="340" y="220" width="120" height="175" rx="10" fill="url(#tankMetal3d)" stroke="#38bdf8" strokeWidth={hoveredId === 'smallTank' ? 3 : 2} />
              <ellipse cx="400" cy="220" rx="60" ry="16" fill="#64748b" stroke="#38bdf8" strokeWidth="1.5" />
              <rect x="350" y="252" width="100" height="143" fill="url(#milkGrad)" opacity="0.4" />
              <ellipse cx="400" cy="252" rx="50" ry="12" fill="#f1f5f9" opacity="0.3" />
              {/* 3D edges */}
              <rect x="343" y="260" width="5" height="120" rx="2" fill="#94a3b8" opacity="0.1" />
              <text x="400" y="320" textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="800">SAMPLE</text>
              <text x="400" y="342" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="600">Testing Unit</text>
              {/* Sensor probe marks */}
              {[248, 275, 302, 329, 356, 383].map((sy, i) => (
                <line key={i} x1="460" y1={sy} x2="480" y2={sy} stroke={['#f43f5e','#38bdf8','#a78bfa','#fb923c','#34d399','#c084fc'][i]} strokeWidth="3" opacity="0.6" />
              ))}
              {hoveredId === 'smallTank' && <rect x="336" y="202" width="128" height="200" rx="12" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 4" style={{ animation: 'dashFlow 1s linear infinite' }} />}
            </g>

            {/* ========== SENSOR 1: DS18B20 Temperature (3D card) ========== */}
            <g {...hover('ds18b20')} className="cursor-pointer">
              <rect x="470" y="70" width="200" height="130" rx="12" fill="rgba(15,23,42,0.7)" stroke={hoveredId === 'ds18b20' ? '#f43f5e' : 'rgba(244,63,94,0.5)'} strokeWidth={hoveredId === 'ds18b20' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="472" y="198" width="196" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
              {/* Probe body — stainless steel cylinder */}
              <rect x="500" y="108" width="12" height="60" rx="6" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x="502" y="108" width="3" height="60" rx="1" fill="#cbd5e1" opacity="0.3" />
              {/* Probe tip */}
              <ellipse cx="506" cy="168" rx="6" ry="4" fill="#64748b" stroke="#94a3b8" strokeWidth="1" />
              {/* Cable from probe */}
              <line x1="506" y1="108" x2="506" y2="95" stroke="#f43f5e" strokeWidth="2" />
              <line x1="506" y1="95" x2="530" y2="95" stroke="#f43f5e" strokeWidth="2" />
              {/* PCB module */}
              <rect x="530" y="115" width="50" height="35" rx="4" fill="#0f172a" stroke="#f43f5e" strokeWidth="1" />
              <rect x="536" y="122" width="16" height="10" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="0.5" />
              <text x="544" y="130" textAnchor="middle" fill="#f43f5e" fontSize="5" fontWeight="700">IC</text>
              {/* 4.7kΩ pull-up resistor */}
              <rect x="555" y="125" width="18" height="7" rx="3" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5" />
              <text x="564" y="131" textAnchor="middle" fill="#854d0e" fontSize="4">4.7k</text>
              {/* 3 pins */}
              {['VCC','DATA','GND'].map((p, i) => (
                <g key={p}>
                  <rect x={537 + i * 14} y="148" width="4" height="10" rx="1" fill="#fbbf24" opacity="0.7" />
                  <text x={539 + i * 14} y="168" textAnchor="middle" fill="#64748b" fontSize="6" fontWeight="600">{p}</text>
                </g>
              ))}
              {/* Temperature reading */}
              <text x="620" y="130" fill="#f43f5e" fontSize="22" fontWeight="800">🌡️</text>
              {/* Labels */}
              <text x="570" y="90" textAnchor="middle" fill="#f43f5e" fontSize="15" fontWeight="800">DS18B20</text>
              <text x="570" y="188" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Temperature • D2 • OneWire</text>
              {/* Active dot */}
              {dataFlowActive && <circle cx="655" cy="85" r="5" fill="#f43f5e" opacity="0.7"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" /></circle>}
              {/* Wire to tank */}
              <line x1="470" y1="135" x2="460" y2="248" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 3" opacity="0.4" />
            </g>

            {/* ========== SENSOR 2: pH-4502C (3D card) ========== */}
            <g {...hover('ph4502c')} className="cursor-pointer">
              <rect x="470" y="215" width="200" height="130" rx="12" fill="rgba(15,23,42,0.7)" stroke={hoveredId === 'ph4502c' ? '#38bdf8' : 'rgba(56,189,248,0.5)'} strokeWidth={hoveredId === 'ph4502c' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="472" y="343" width="196" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
              {/* BNC connector */}
              <circle cx="510" cy="275" r="12" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="510" cy="275" r="7" fill="#1e293b" stroke="#475569" strokeWidth="1" />
              <circle cx="510" cy="275" r="3" fill="#38bdf8" opacity="0.5" />
              {/* pH probe glass electrode */}
              <rect x="504" y="290" width="12" height="40" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="1.5" />
              <ellipse cx="510" cy="330" rx="6" ry="4" fill="rgba(56,189,248,0.3)" stroke="#38bdf8" strokeWidth="1" />
              {/* Amplifier board */}
              <rect x="540" y="255" width="55" height="38" rx="4" fill="#065f46" stroke="#38bdf8" strokeWidth="1" />
              <rect x="546" y="262" width="18" height="12" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="0.5" />
              <text x="555" y="271" textAnchor="middle" fill="#38bdf8" fontSize="5" fontWeight="700">OP</text>
              {/* Potentiometer */}
              <circle cx="575" cy="280" r="6" fill="#334155" stroke="#64748b" strokeWidth="1" />
              <line x1="575" y1="276" x2="575" y2="280" stroke="#94a3b8" strokeWidth="1.5" />
              {/* Pins */}
              {['V+','Ao','GND'].map((p, i) => (
                <g key={p}>
                  <rect x={547 + i * 14} y="291" width="4" height="10" rx="1" fill="#fbbf24" opacity="0.7" />
                  <text x={549 + i * 14} y="312" textAnchor="middle" fill="#64748b" fontSize="6" fontWeight="600">{p}</text>
                </g>
              ))}
              {/* Icon */}
              <text x="625" y="280" fill="#38bdf8" fontSize="22" fontWeight="800">🧪</text>
              {/* Labels */}
              <text x="570" y="237" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="800">pH-4502C</text>
              <text x="570" y="335" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">pH Level • A0 • Analog</text>
              {dataFlowActive && <circle cx="655" cy="230" r="5" fill="#38bdf8" opacity="0.7"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" begin="0.2s" /></circle>}
              <line x1="470" y1="280" x2="460" y2="275" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" opacity="0.4" />
            </g>

            {/* ========== SENSOR 3: MQ-4 Gas (3D card) ========== */}
            <g {...hover('mq4')} className="cursor-pointer">
              <rect x="470" y="360" width="200" height="130" rx="12" fill="rgba(15,23,42,0.7)" stroke={hoveredId === 'mq4' ? '#a78bfa' : 'rgba(167,139,250,0.5)'} strokeWidth={hoveredId === 'mq4' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="472" y="488" width="196" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
              {/* Metal mesh cap (cylinder) */}
              <ellipse cx="515" cy="400" rx="16" ry="6" fill="#64748b" stroke="#a78bfa" strokeWidth="1.5" />
              <rect x="499" y="400" width="32" height="40" fill="#475569" stroke="#a78bfa" strokeWidth="1.5" />
              <ellipse cx="515" cy="440" rx="16" ry="6" fill="#334155" stroke="#a78bfa" strokeWidth="1" />
              {/* Mesh pattern */}
              {Array.from({ length: 4 }, (_, i) => (
                <line key={i} x1="503" y1={408 + i * 8} x2="527" y2={408 + i * 8} stroke="#a78bfa" strokeWidth="0.5" opacity="0.3" />
              ))}
              {/* Heater coil inside */}
              <circle cx="515" cy="420" r="8" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.4" />
              <circle cx="515" cy="420" r="4" fill="#fbbf24" opacity="0.15" />
              {/* 6 pins */}
              {Array.from({ length: 6 }, (_, i) => (
                <rect key={i} x={502 + i * 5} y="446" width="3" height="10" rx="0.5" fill="#94a3b8" opacity="0.6" />
              ))}
              {/* Breakout board */}
              <rect x="545" y="398" width="50" height="38" rx="4" fill="#0f172a" stroke="#a78bfa" strokeWidth="1" />
              <rect x="551" y="405" width="16" height="10" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="0.5" />
              {/* Pot */}
              <circle cx="580" cy="425" r="5" fill="#334155" stroke="#64748b" strokeWidth="1" />
              <line x1="580" y1="421" x2="580" y2="425" stroke="#94a3b8" strokeWidth="1.5" />
              {/* Icon */}
              <text x="625" y="428" fill="#a78bfa" fontSize="22" fontWeight="800">💨</text>
              {/* Labels */}
              <text x="570" y="382" textAnchor="middle" fill="#a78bfa" fontSize="15" fontWeight="800">MQ-4</text>
              <text x="570" y="478" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Gas / Odor • A1 • Analog</text>
              {dataFlowActive && <circle cx="655" cy="375" r="5" fill="#a78bfa" opacity="0.7"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" begin="0.4s" /></circle>}
              <line x1="470" y1="425" x2="460" y2="302" stroke="#a78bfa" strokeWidth="2" strokeDasharray="5 3" opacity="0.4" />
            </g>

            {/* ========== SENSOR 4: TCS3200 Color (3D card) ========== */}
            <g {...hover('tcs3200')} className="cursor-pointer">
              <rect x="470" y="505" width="200" height="130" rx="12" fill="rgba(15,23,42,0.7)" stroke={hoveredId === 'tcs3200' ? '#fb923c' : 'rgba(251,146,60,0.5)'} strokeWidth={hoveredId === 'tcs3200' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="472" y="633" width="196" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
              {/* Sensor module PCB */}
              <rect x="495" y="540" width="55" height="55" rx="4" fill="#065f46" stroke="#fb923c" strokeWidth="1.5" />
              {/* 4 white LEDs */}
              {[[505,550],[540,550],[505,580],[540,580]].map(([cx,cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="4" fill="#f8fafc" opacity="0.7" stroke="#fb923c" strokeWidth="0.5" />
              ))}
              {/* Photodiode array (center chip) */}
              <rect x="515" y="558" width="16" height="16" rx="2" fill="#0f172a" stroke="#fb923c" strokeWidth="1" />
              {/* 8x8 grid hint */}
              {Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (
                <rect key={`${r}${c}`} x={518 + c * 4} y={561 + r * 4} width="2" height="2" fill="#fb923c" opacity="0.3" />
              )))}
              {/* Pin header */}
              {['S0','S1','S2','S3','OUT'].map((p, i) => (
                <g key={p}>
                  <rect x={497 + i * 10} y="595" width="4" height="8" rx="1" fill="#fbbf24" opacity="0.7" />
                  <text x={499 + i * 10} y="614" textAnchor="middle" fill="#64748b" fontSize="5" fontWeight="600">{p}</text>
                </g>
              ))}
              {/* Color filter squares */}
              {[['#f43f5e',565],['#22c55e',580],['#3b82f6',595],['#f8fafc',610]].map(([c, y]) => (
                <rect key={String(y)} x="570" y={Number(y) - 8} width="10" height="10" rx="2" fill={String(c)} opacity="0.5" stroke={String(c)} strokeWidth="0.5" />
              ))}
              {/* Icon */}
              <text x="625" y="575" fill="#fb923c" fontSize="22" fontWeight="800">🎨</text>
              {/* Labels */}
              <text x="570" y="527" textAnchor="middle" fill="#fb923c" fontSize="15" fontWeight="800">TCS3200</text>
              <text x="570" y="625" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Color • D3-D6 • Freq Out</text>
              {dataFlowActive && <circle cx="655" cy="520" r="5" fill="#fb923c" opacity="0.7"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" begin="0.6s" /></circle>}
              <line x1="470" y1="570" x2="460" y2="329" stroke="#fb923c" strokeWidth="2" strokeDasharray="5 3" opacity="0.4" />
            </g>

            {/* ========== SENSOR 5: SEN0169 Conductivity (3D card) ========== */}
            <g {...hover('sen0169')} className="cursor-pointer">
              <rect x="470" y="650" width="200" height="130" rx="12" fill="rgba(15,23,42,0.7)" stroke={hoveredId === 'sen0169' ? '#34d399' : 'rgba(52,211,153,0.5)'} strokeWidth={hoveredId === 'sen0169' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="472" y="778" width="196" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
              {/* Two electrode probes */}
              <rect x="500" y="690" width="8" height="50" rx="4" fill="#94a3b8" stroke="#34d399" strokeWidth="1" />
              <rect x="516" y="690" width="8" height="50" rx="4" fill="#94a3b8" stroke="#34d399" strokeWidth="1" />
              {/* Electrode tips (gold) */}
              <rect x="501" y="730" width="6" height="12" rx="3" fill="#fbbf24" opacity="0.6" />
              <rect x="517" y="730" width="6" height="12" rx="3" fill="#fbbf24" opacity="0.6" />
              {/* Signal arcs between probes */}
              <path d="M 508 710 Q 512 705 516 710" fill="none" stroke="#34d399" strokeWidth="1" opacity="0.4" />
              <path d="M 508 720 Q 512 715 516 720" fill="none" stroke="#34d399" strokeWidth="1" opacity="0.3" />
              {/* Amplifier board */}
              <rect x="540" y="690" width="55" height="38" rx="4" fill="#0f172a" stroke="#34d399" strokeWidth="1" />
              <rect x="546" y="697" width="20" height="12" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="0.5" />
              <text x="556" y="706" textAnchor="middle" fill="#34d399" fontSize="5" fontWeight="700">AMP</text>
              {/* Pot */}
              <circle cx="580" cy="715" r="5" fill="#334155" stroke="#64748b" strokeWidth="1" />
              {/* Pins */}
              {['V+','Ao','GND'].map((p, i) => (
                <g key={p}>
                  <rect x={547 + i * 14} y="726" width="4" height="10" rx="1" fill="#fbbf24" opacity="0.7" />
                  <text x={549 + i * 14} y="748" textAnchor="middle" fill="#64748b" fontSize="6" fontWeight="600">{p}</text>
                </g>
              ))}
              {/* Icon */}
              <text x="625" y="720" fill="#34d399" fontSize="22" fontWeight="800">⚡</text>
              {/* Labels */}
              <text x="570" y="672" textAnchor="middle" fill="#34d399" fontSize="15" fontWeight="800">SEN0169</text>
              <text x="570" y="770" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Conductivity • A2 • Analog</text>
              {dataFlowActive && <circle cx="655" cy="665" r="5" fill="#34d399" opacity="0.7"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" begin="0.8s" /></circle>}
              <line x1="470" y1="715" x2="460" y2="356" stroke="#34d399" strokeWidth="2" strokeDasharray="5 3" opacity="0.4" />
            </g>

            {/* ========== SENSOR 6: TS-300B Turbidity (3D card) ========== */}
            <g {...hover('ts300b')} className="cursor-pointer">
              <rect x="470" y="795" width="200" height="130" rx="12" fill="rgba(15,23,42,0.7)" stroke={hoveredId === 'ts300b' ? '#c084fc' : 'rgba(192,132,252,0.5)'} strokeWidth={hoveredId === 'ts300b' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="472" y="923" width="196" height="4" rx="2" fill="rgba(0,0,0,0.3)" />
              {/* IR LED emitter */}
              <path d="M 502 860 Q 502 840 510 835 Q 518 840 518 860" fill="rgba(192,132,252,0.3)" stroke="#c084fc" strokeWidth="1.5" />
              <rect x="502" y="860" width="16" height="6" rx="1" fill="#334155" stroke="#c084fc" strokeWidth="1" />
              {/* Light beam */}
              <line x1="518" y1="850" x2="534" y2="850" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.4" />
              {/* Detector */}
              <rect x="534" y="840" width="14" height="26" rx="3" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
              <rect x="537" y="846" width="8" height="8" rx="1" fill="#c084fc" opacity="0.2" />
              {/* Scattered light arrows */}
              <line x1="526" y1="845" x2="530" y2="838" stroke="#c084fc" strokeWidth="1" opacity="0.3" />
              <line x1="526" y1="855" x2="530" y2="862" stroke="#c084fc" strokeWidth="1" opacity="0.3" />
              {/* Signal board */}
              <rect x="560" y="835" width="50" height="38" rx="4" fill="#065f46" stroke="#c084fc" strokeWidth="1" />
              <rect x="566" y="842" width="16" height="10" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="0.5" />
              <text x="574" y="850" textAnchor="middle" fill="#c084fc" fontSize="5" fontWeight="700">ADC</text>
              {/* Pins */}
              {['V+','Ao','GND'].map((p, i) => (
                <g key={p}>
                  <rect x={567 + i * 12} y="871" width="4" height="10" rx="1" fill="#fbbf24" opacity="0.7" />
                  <text x={569 + i * 12} y="893" textAnchor="middle" fill="#64748b" fontSize="6" fontWeight="600">{p}</text>
                </g>
              ))}
              {/* Icon */}
              <text x="635" y="862" fill="#c084fc" fontSize="22" fontWeight="800">🔬</text>
              {/* Labels */}
              <text x="570" y="817" textAnchor="middle" fill="#c084fc" fontSize="15" fontWeight="800">TS-300B</text>
              <text x="570" y="915" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Turbidity • A3 • Analog</text>
              {dataFlowActive && <circle cx="655" cy="810" r="5" fill="#c084fc" opacity="0.7"><animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite" begin="1s" /></circle>}
              <line x1="470" y1="860" x2="460" y2="383" stroke="#c084fc" strokeWidth="2" strokeDasharray="5 3" opacity="0.4" />
            </g>

            {/* ========== WIRES: Sensors → Arduino ========== */}
            {[
              { sy: 135, color: '#f43f5e' },
              { sy: 280, color: '#38bdf8' },
              { sy: 425, color: '#a78bfa' },
              { sy: 570, color: '#fb923c' },
              { sy: 715, color: '#34d399' },
              { sy: 860, color: '#c084fc' },
            ].map((w, i) => (
              <path key={`sw-${i}`}
                d={`M 670 ${w.sy} C 720 ${w.sy}, 740 440, 760 440`}
                fill="none" stroke={w.color} strokeWidth="2"
                strokeDasharray={dataFlowActive ? '6 4' : 'none'}
                opacity="0.4"
                style={dataFlowActive ? { animation: 'dashFlow 1.2s linear infinite' } : {}}
              />
            ))}
            <text x="720" y="360" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="700">Sensor Data →</text>

            {/* ========== ARDUINO UNO (3D detailed PCB) ========== */}
            <g {...hover('arduino')} className="cursor-pointer" filter="url(#dshadow)">
              <rect x="740" y="370" width="195" height="145" rx="8" fill="url(#boardGrad)" stroke="#059669" strokeWidth="2.5" />
              <rect x="740" y="370" width="195" height="145" rx="8" fill="url(#boardDots)" />
              {/* 3D depth edge */}
              <rect x="744" y="511" width="187" height="7" rx="3" fill="#064e3b" />
              <rect x="744" y="515" width="187" height="4" rx="2" fill="#043927" />
              {/* USB-B port (3D) */}
              <rect x="744" y="390" width="28" height="22" rx="3" fill="#334155" stroke="#64748b" strokeWidth="2" />
              <rect x="747" y="393" width="22" height="16" rx="2" fill="#1e293b" />
              <rect x="750" y="396" width="16" height="10" rx="1" fill="#0f172a" />
              {/* DC barrel jack */}
              <rect x="744" y="420" width="22" height="16" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
              {/* ATmega328P chip (3D) */}
              <rect x="792" y="408" width="64" height="46" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
              <rect x="794" y="410" width="60" height="42" rx="3" fill="#111827" />
              {/* Chip pins */}
              {Array.from({ length: 8 }, (_, i) => <>
                <rect key={`lp${i}`} x="786" y={412 + i * 5} width="7" height="3" rx="0.5" fill="#94a3b8" opacity="0.7" />
                <rect key={`rp${i}`} x={855} y={412 + i * 5} width="7" height="3" rx="0.5" fill="#94a3b8" opacity="0.7" />
              </>)}
              <text x="824" y="429" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="800">ATmega</text>
              <text x="824" y="443" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="800">328P</text>
              {/* Crystal oscillator */}
              <rect x="870" y="412" width="14" height="22" rx="3" fill="#334155" stroke="#475569" strokeWidth="1" />
              <text x="877" y="426" textAnchor="middle" fill="#64748b" fontSize="6" fontWeight="700">16M</text>
              {/* Digital pin headers */}
              {Array.from({ length: 14 }, (_, i) => (
                <rect key={`dpin-${i}`} x={750 + i * 12} y="363" width="6" height="11" rx="1" fill="#fbbf24" opacity="0.7" />
              ))}
              {/* Analog pin headers */}
              {Array.from({ length: 6 }, (_, i) => (
                <rect key={`apin-${i}`} x={770 + i * 16} y="511" width="6" height="11" rx="1" fill="#34d399" opacity="0.7" />
              ))}
              {/* Power LED */}
              <circle cx="895" cy="395" r="4.5" fill="#22c55e" opacity="0.9" />
              <circle cx="895" cy="395" r="9" fill="#22c55e" opacity="0.15" filter="url(#glow-green)" />
              {/* Reset button */}
              <rect x="888" y="455" width="14" height="14" rx="3" fill="#475569" stroke="#64748b" strokeWidth="1" />
              <text x="837" y="488" textAnchor="middle" fill="#22c55e" fontSize="15" fontWeight="800">Arduino Uno R3</text>
              <text x="837" y="505" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Microcontroller</text>
              {hoveredId === 'arduino' && <rect x="737" y="360" width="201" height="164" rx="10" fill="none" stroke="#38bdf8" strokeWidth="3" />}
            </g>

            {/* ========== ML MODEL NODE ========== */}
            <g {...hover('ml')} className="cursor-pointer">
              <rect x="770" y="560" width="130" height="62" rx="18" fill="rgba(192,132,252,0.12)" stroke="#c084fc" strokeWidth={hoveredId === 'ml' ? 3 : 2} filter="url(#dshadow-light)" />
              <circle cx="805" cy="590" r="15" fill="rgba(192,132,252,0.15)" stroke="#c084fc" strokeWidth="1.5" />
              <text x="805" y="596" textAnchor="middle" fontSize="16">🧠</text>
              <text x="855" y="585" textAnchor="middle" fill="#c084fc" fontSize="14" fontWeight="800">ML Model</text>
              <text x="855" y="603" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Random Forest</text>
              <line x1="837" y1="522" x2="837" y2="560" stroke="#c084fc" strokeWidth="2.5" strokeDasharray={dataFlowActive ? '5 4' : 'none'} opacity="0.5"
                style={dataFlowActive ? { animation: 'dashFlow 1s linear infinite' } : {}} />
            </g>

            {/* ========== WIRES: Processing → Actuators ========== */}
            {[
              { endY: 140, color: '#f43f5e' },
              { endY: 370, color: '#fbbf24' },
              { endY: 590, color: '#34d399' },
            ].map((w, i) => (
              <path key={`aw-${i}`}
                d={`M 935 440 C 990 440, 1010 ${w.endY + 40}, 1050 ${w.endY + 40}`}
                fill="none" stroke={spoiled ? '#f43f5e' : w.color} strokeWidth={spoiled ? 3 : 2}
                strokeDasharray={(dataFlowActive || spoiled) ? '6 4' : 'none'}
                opacity={spoiled ? 0.85 : 0.4}
                style={(dataFlowActive || spoiled) ? { animation: 'dashFlow 0.8s linear infinite' } : {}}
              />
            ))}
            <text x="990" y="430" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="700">→ Control</text>

            {/* ========== ACTUATOR 1: RGB LED (3D detailed diagram) ========== */}
            <g {...hover('led')} className="cursor-pointer">
              {/* Card background */}
              <rect x="1060" y="90" width="220" height="180" rx="12" fill="rgba(15,23,42,0.7)" stroke={spoiled ? '#f43f5e' : fresh ? '#34d399' : '#475569'} strokeWidth={hoveredId === 'led' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="1062" y="268" width="216" height="4" rx="2" fill="rgba(0,0,0,0.3)" />

              {/* LED 3D dome */}
              <path d="M 1072 220 L 1072 200 Q 1072 145 1110 130 Q 1148 145 1148 200 L 1148 220"
                fill={spoiled ? 'url(#ledRedGrad)' : fresh ? 'url(#ledGreenGrad)' : 'url(#ledOffGrad)'}
                stroke={spoiled ? '#f43f5e' : fresh ? '#34d399' : '#475569'} strokeWidth="2" />
              {/* LED flat base */}
              <ellipse cx="1110" cy="220" rx="38" ry="10" fill="rgba(30,41,59,0.9)" stroke={spoiled ? '#f43f5e' : fresh ? '#34d399' : '#64748b'} strokeWidth="2" />
              <rect x="1082" y="210" width="56" height="12" rx="2" fill="rgba(30,41,59,0.8)" stroke={spoiled ? '#f43f5e' : fresh ? '#34d399' : '#475569'} strokeWidth="1" />
              {/* Reflection highlight */}
              <path d="M 1090 175 Q 1090 158 1105 148" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="3" strokeLinecap="round" />
              {/* Inner die */}
              <rect x="1102" y="192" width="16" height="16" rx="2" fill={spoiled ? '#f43f5e' : fresh ? '#34d399' : '#334155'} opacity="0.5" />
              {/* Anode / Cathode legs */}
              <line x1="1098" y1="230" x2="1098" y2="255" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="1122" y1="230" x2="1122" y2="255" stroke="#94a3b8" strokeWidth="2.5" />
              {/* Flat edge (cathode) */}
              <line x1="1072" y1="200" x2="1072" y2="215" stroke={spoiled ? '#f43f5e' : '#475569'} strokeWidth="3" />
              {/* 220Ω Resistor */}
              <rect x="1088" y="247" width="20" height="8" rx="3" fill="#fb923c" stroke="#d97706" strokeWidth="0.8" />
              <line x1="1093" y1="247" x2="1093" y2="255" stroke="#f43f5e" strokeWidth="1.2" />
              <line x1="1097" y1="247" x2="1097" y2="255" stroke="#f43f5e" strokeWidth="1.2" />
              <line x1="1101" y1="247" x2="1101" y2="255" stroke="#854d0e" strokeWidth="1.2" />
              {/* Pin labels */}
              <text x="1098" y="264" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="600">A</text>
              <text x="1122" y="264" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="600">K</text>

              {/* Glow effects */}
              {spoiled && <circle cx="1110" cy="170" r="30" fill="#f43f5e" opacity="0.3" filter="url(#glow-red)" style={{ animation: 'ledBlink 0.5s infinite' }} />}
              {fresh && <circle cx="1110" cy="170" r="25" fill="#34d399" opacity="0.25" filter="url(#glow-green)" />}

              {/* Label */}
              <text x="1110" y="115" textAnchor="middle" fill={spoiled ? '#f43f5e' : fresh ? '#34d399' : '#94a3b8'} fontSize="16" fontWeight="800">RGB LED</text>
              <text x="1110" y="135" textAnchor="middle" fill={spoiled ? '#fca5a5' : fresh ? '#6ee7b7' : '#64748b'} fontSize="12" fontWeight="600">
                {spoiled ? '🔴 RED — ALERT!' : fresh ? '🟢 GREEN — OK' : 'Status Indicator'}
              </text>
              {/* Pin info */}
              <text x="1025" y="248" fill="#475569" fontSize="9" fontWeight="600">D9-D11</text>
              <text x="1165" y="248" fill="#475569" fontSize="9" fontWeight="600">220Ω</text>
            </g>

            {/* ========== ACTUATOR 2: PIEZO BUZZER (3D detailed diagram) ========== */}
            <g {...hover('buzzer')} className="cursor-pointer">
              {/* Card background */}
              <rect x="1060" y="310" width="220" height="200" rx="12" fill="rgba(15,23,42,0.7)" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth={hoveredId === 'buzzer' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="1062" y="508" width="216" height="4" rx="2" fill="rgba(0,0,0,0.3)" />

              {/* Buzzer 3D body */}
              {/* Top cap (ellipse) */}
              <ellipse cx="1110" cy="370" rx="40" ry="14" fill="#334155" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth="2" />
              {/* Cylinder body */}
              <rect x="1070" y="370" width="80" height="60" fill="url(#buzzerBody)" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth="2" />
              {/* Bottom cap */}
              <ellipse cx="1110" cy="430" rx="40" ry="14" fill="#0f172a" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth="1.5" />
              {/* 3D left/right shading */}
              <rect x="1070" y="374" width="8" height="56" fill="#0f172a" opacity="0.3" />
              <rect x="1142" y="374" width="8" height="56" fill="#0f172a" opacity="0.2" />
              {/* Piezo element — concentric rings on top */}
              <circle cx="1110" cy="370" r="28" fill="none" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth="1" opacity="0.5" />
              <circle cx="1110" cy="370" r="20" fill="none" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth="1" opacity="0.4" />
              <circle cx="1110" cy="370" r="12" fill="none" stroke={spoiled ? '#f43f5e' : '#fbbf24'} strokeWidth="1" opacity="0.3" />
              <circle cx="1110" cy="370" r="5" fill={spoiled ? '#f43f5e' : '#fbbf24'} opacity="0.6" />
              {/* + / - polarity */}
              <text x="1085" y="376" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="800">+</text>
              <text x="1135" y="376" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="800">−</text>
              {/* Legs */}
              <line x1="1095" y1="444" x2="1095" y2="470" stroke="#94a3b8" strokeWidth="3" />
              <line x1="1125" y1="444" x2="1125" y2="470" stroke="#f43f5e" strokeWidth="3" />
              {/* Pin labels */}
              <text x="1095" y="482" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="600">GND</text>
              <text x="1125" y="482" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="600">D7</text>

              {/* Sound wave arcs */}
              {spoiled && <>
                <path d="M 1156 358 Q 1172 370 1156 382" fill="none" stroke="#f43f5e" strokeWidth="2.5" opacity="0.8" style={{ animation: 'ledBlink 0.3s infinite' }} />
                <path d="M 1164 350 Q 1186 370 1164 390" fill="none" stroke="#f43f5e" strokeWidth="2" opacity="0.5" style={{ animation: 'ledBlink 0.3s infinite', animationDelay: '0.1s' }} />
                <path d="M 1172 342 Q 1200 370 1172 398" fill="none" stroke="#f43f5e" strokeWidth="1.5" opacity="0.3" style={{ animation: 'ledBlink 0.3s infinite', animationDelay: '0.2s' }} />
              </>}

              {/* Label */}
              <text x="1110" y="340" textAnchor="middle" fill={spoiled ? '#f43f5e' : '#fbbf24'} fontSize="16" fontWeight="800">Piezo Buzzer</text>
              <text x="1110" y="500" textAnchor="middle" fill={spoiled ? '#fca5a5' : '#64748b'} fontSize="12" fontWeight="600">
                {spoiled ? '🔊 ALARM ON!' : 'Audible Alarm'}
              </text>
            </g>

            {/* ========== ACTUATOR 3: DFPLAYER + SPEAKER (3D detailed diagram) ========== */}
            <g {...hover('dfplayer')} className="cursor-pointer">
              {/* Card background */}
              <rect x="1060" y="550" width="220" height="220" rx="12" fill="rgba(15,23,42,0.7)" stroke={spoiled ? '#f43f5e' : '#34d399'} strokeWidth={hoveredId === 'dfplayer' ? 3 : 1.5} filter="url(#dshadow)" style={{ transition: 'all 0.2s' }} />
              <rect x="1062" y="768" width="216" height="4" rx="2" fill="rgba(0,0,0,0.3)" />

              {/* DFPlayer PCB (3D) */}
              <rect x="1020" y="600" width="85" height="56" rx="5" fill="url(#pcbGreen)" stroke={spoiled ? '#f43f5e' : '#34d399'} strokeWidth="2" />
              <rect x="1022" y="654" width="81" height="4" rx="2" fill="#043927" />
              {/* PCB traces */}
              <line x1="1028" y1="618" x2="1052" y2="618" stroke="#059669" strokeWidth="0.8" opacity="0.4" />
              <line x1="1028" y1="630" x2="1048" y2="630" stroke="#059669" strokeWidth="0.8" opacity="0.4" />
              <line x1="1068" y1="612" x2="1068" y2="642" stroke="#059669" strokeWidth="0.8" opacity="0.4" />
              {/* Main IC chip */}
              <rect x="1044" y="610" width="32" height="22" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1" />
              {Array.from({ length: 5 }, (_, i) => <>
                <rect key={`cl${i}`} x="1039" y={613 + i * 4} width="6" height="2.5" rx="0.5" fill="#94a3b8" opacity="0.6" />
                <rect key={`cr${i}`} x={1075} y={613 + i * 4} width="6" height="2.5" rx="0.5" fill="#94a3b8" opacity="0.6" />
              </>)}
              <text x="1060" y="624" textAnchor="middle" fill="#6ee7b7" fontSize="7" fontWeight="800">YX5200</text>
              {/* Micro SD slot */}
              <rect x="1026" y="640" width="28" height="14" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1" />
              <rect x="1029" y="643" width="18" height="8" rx="1.5" fill="#475569" />
              <text x="1040" y="650" textAnchor="middle" fill="#94a3b8" fontSize="7" fontWeight="700">SD</text>
              {/* Pin headers */}
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x={1024 + i * 10} y="654" width="5" height="9" rx="1" fill="#fbbf24" opacity="0.6" />
              ))}
              {/* Label */}
              <text x="1062" y="592" fill={spoiled ? '#f43f5e' : '#34d399'} fontSize="12" fontWeight="800">DFPlayer Mini</text>

              {/* Wire to speaker */}
              <line x1="1105" y1="628" x2="1130" y2="628" stroke={spoiled ? '#f43f5e' : '#34d399'} strokeWidth="2.5" strokeDasharray={spoiled ? '4 3' : 'none'}
                style={spoiled ? { animation: 'dashFlow 0.6s linear infinite' } : {}} />

              {/* Speaker (3D detailed) */}
              <rect x="1130" y="596" width="72" height="72" rx="8" fill="#1e293b" stroke={spoiled ? '#f43f5e' : '#475569'} strokeWidth="2" />
              {/* 3D edge */}
              <rect x="1132" y="666" width="68" height="4" rx="2" fill="#0f172a" />
              {/* Outer frame ring */}
              <circle cx="1166" cy="632" r="30" fill="none" stroke={spoiled ? '#f43f5e' : '#64748b'} strokeWidth="2" />
              {/* Cone surround */}
              <circle cx="1166" cy="632" r="24" fill="url(#speakerCone)" stroke={spoiled ? '#f43f5e' : '#475569'} strokeWidth="1" />
              {/* Cone ridges */}
              <circle cx="1166" cy="632" r="18" fill="none" stroke={spoiled ? 'rgba(244,63,94,0.4)' : 'rgba(71,85,105,0.4)'} strokeWidth="0.8" />
              <circle cx="1166" cy="632" r="12" fill="none" stroke={spoiled ? 'rgba(244,63,94,0.3)' : 'rgba(71,85,105,0.3)'} strokeWidth="0.8" />
              {/* Dust cap */}
              <circle cx="1166" cy="632" r="8" fill={spoiled ? 'rgba(244,63,94,0.3)' : '#0f172a'} stroke={spoiled ? '#f43f5e' : '#334155'} strokeWidth="1.5" />
              {/* Mounting screws */}
              <circle cx="1138" cy="604" r="3" fill="#475569" stroke="#64748b" strokeWidth="0.8" />
              <circle cx="1194" cy="604" r="3" fill="#475569" stroke="#64748b" strokeWidth="0.8" />
              <circle cx="1138" cy="660" r="3" fill="#475569" stroke="#64748b" strokeWidth="0.8" />
              <circle cx="1194" cy="660" r="3" fill="#475569" stroke="#64748b" strokeWidth="0.8" />
              {/* Speaker glow */}
              {spoiled && <circle cx="1166" cy="632" r="30" fill="#f43f5e" opacity="0.1" filter="url(#glow-red)" style={{ animation: 'ledBlink 0.6s infinite' }} />}

              {/* Sound waves */}
              {spoiled && <>
                <path d="M 1202 620 Q 1218 632 1202 644" fill="none" stroke="#f43f5e" strokeWidth="2.5" opacity="0.7">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="0.5s" repeatCount="indefinite" />
                </path>
                <path d="M 1210 612 Q 1232 632 1210 652" fill="none" stroke="#f43f5e" strokeWidth="2" opacity="0.5">
                  <animate attributeName="opacity" values="0.1;0.6;0.1" dur="0.5s" repeatCount="indefinite" begin="0.15s" />
                </path>
              </>}

              {/* Labels */}
              <text x="1110" y="690" textAnchor="middle" fill={spoiled ? '#f43f5e' : '#34d399'} fontSize="16" fontWeight="800">Voice Module + Speaker</text>
              <text x="1110" y="710" textAnchor="middle" fill={spoiled ? '#fca5a5' : '#64748b'} fontSize="12" fontWeight="600">
                {spoiled ? '⚠️ "Milk is Spoiled!"' : 'Audio Warning System'}
              </text>
              {/* Pin info */}
              <text x="1062" y="674" fill="#475569" fontSize="9" fontWeight="600">D4/D5 Serial</text>
            </g>

            {/* ========== BREADBOARD ========== */}
            <g>
              <rect x="730" y="660" width="210" height="55" rx="6" fill="#d4d4d8" stroke="#a1a1aa" strokeWidth="1.5" opacity="0.25" />
              <rect x="732" y="713" width="206" height="4" rx="2" fill="#b0b0b0" opacity="0.15" />
              <line x1="736" y1="670" x2="934" y2="670" stroke="#f43f5e" strokeWidth="1.2" opacity="0.2" />
              <line x1="736" y1="675" x2="934" y2="675" stroke="#3b82f6" strokeWidth="1.2" opacity="0.2" />
              {Array.from({ length: 36 }, (_, i) => <>
                <circle key={`t${i}`} cx={738 + i * 5.5} cy={685} r="1.5" fill="#78716c" opacity="0.35" />
                <circle key={`b${i}`} cx={738 + i * 5.5} cy={700} r="1.5" fill="#78716c" opacity="0.35" />
              </>)}
              <text x="835" y="735" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">Breadboard & Jumper Wires</text>
            </g>

            {/* Resistors */}
            {[755, 805, 855].map((rx, i) => (
              <g key={i}>
                <rect x={rx} y="648" width="20" height="9" rx="4" fill={['#fb923c','#a78bfa','#f43f5e'][i]} opacity="0.5" stroke={['#d97706','#7c3aed','#be123c'][i]} strokeWidth="0.8" />
                <line x1={rx - 4} y1="652" x2={rx} y2="652" stroke="#94a3b8" strokeWidth="1" />
                <line x1={rx + 20} y1="652" x2={rx + 24} y2="652" stroke="#94a3b8" strokeWidth="1" />
              </g>
            ))}
            <text x="815" y="644" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">220Ω Resistors</text>

            {/* ========== LEGEND ========== */}
            <g transform="translate(30, 750)">
              <text x="0" y="0" fill="#64748b" fontSize="14" fontWeight="800" letterSpacing="1.5">LEGEND</text>
              {[
                { color: '#f43f5e', label: 'Temperature' },
                { color: '#38bdf8', label: 'pH Level' },
                { color: '#a78bfa', label: 'Gas / Odor' },
                { color: '#fb923c', label: 'Color' },
                { color: '#34d399', label: 'Conductivity' },
                { color: '#c084fc', label: 'Turbidity' },
              ].map((item, i) => (
                <g key={i}>
                  <circle cx="12" cy={22 + i * 22} r="6" fill={item.color} opacity="0.6" />
                  <text x="26" y={27 + i * 22} fill="#94a3b8" fontSize="12" fontWeight="600">{item.label}</text>
                </g>
              ))}
            </g>
          </svg>
        </div>

        {/* Tooltip panel */}
        {hoveredId && details[hoveredId] && (
          <div className="mt-4 p-4 rounded-xl bg-muted/20 border border-border animate-fade-up">
            <span className="text-base font-bold" style={{ color: details[hoveredId].color }}>{details[hoveredId].title}</span>
            <p className="text-sm text-muted-foreground mt-1">{details[hoveredId].desc}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemModelTab;
