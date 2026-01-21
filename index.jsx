import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Mail, 
  MessageSquare, 
  Target, 
  AlertTriangle,
  Plane,
  Crosshair,
  Coins,
  Star, 
  Trophy,
  Navigation,
  Globe,
  Gamepad2,
  Zap,
  TrendingUp,
  Activity,
  Crown,
  Cpu,
  BookOpen,
  Scale,
  UserCheck,
  Flame,
  Lock,
  Clock,
  Moon,
  Users,
  Wind,
  Radio,
  Gauge
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('experience');
  const [isVisible, setIsVisible] = useState(false);
  const [score, setScore] = useState(45600);
  const [powerUp, setPowerUp] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Track mouse for parallax and HUD
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    setIsVisible(true);
    
    const scoreInterval = setInterval(() => {
      setScore(s => s + Math.floor(Math.random() * 5));
    }, 1500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(scoreInterval);
    };
  }, []);

  const triggerPowerUp = () => {
    setPowerUp(true);
    setShowMessage(true);
    setScore(s => s + 5000);
    
    // Message stays for 4 seconds, powerup glow for 2
    setTimeout(() => setPowerUp(false), 2000);
    setTimeout(() => setShowMessage(false), 4000);
  };

  const handleSaveGame = () => {
    window.print();
  };

  const handleLogout = () => {
    window.location.href = "https://www.youtube.com/watch?v=buCRWEaxp_Y";
  };

  const personalInfo = {
    name: "SQL3D",
    email: "sleepygaming66@gmail.com",
    discord: "sql3d",
    roblox: "SQL3D",
    robloxUrl: "https://www.roblox.com/users/2415046399/profile",
    languages: [
      { name: "English", level: "B2 Intermediate", color: "text-blue-400 border-blue-400" },
      { name: "Filipino", level: "C2 Expert", color: "text-yellow-400 border-yellow-400" },
      { 
        name: "Chinese", 
        level: "A2 Elementary", 
        color: "text-red-500 border-red-500",
        note: "Heritage Perk: Full-blooded Chinese lineage via grandparents." 
      }
    ],
    summary: "I’ve spent my career in the high-pressure world of the PAF, leading attack squadrons and managing the intricacies of presidential security. While I’m at home in the middle of a high-stakes operation, I’ve found that the real key to success isn't just strategy—it’s the people. Today, I’m just as passionate about mentoring the next generation at the Officer Candidate School as I am about tactical excellence, ensuring that my students graduate with the integrity and grit it takes to lead.",
    profileImageUrl: "https://cdn.discordapp.com/attachments/1260649732292870144/1463403124659064842/SQL3D.png?ex=6971b3dd&is=6970625d&hm=c522f2e29e514f2fa64a8bc4ef2e9b8be230aac4ec99fce2d5586026ad7cfe1f&", 
  };

  const experience = [
    {
      title: "Squadron Commander",
      organization: "18th Attack Squadron, PAF",
      period: "2026 — 2026",
      icon: <Flame className="text-white" />,
      tier: "Elite Combat",
      achievements: [
        "Tactical Strike Leadership",
        "Attack Squadron Readiness",
        "Air-to-Ground Coordination",
        "Operational Integrity"
      ]
    },
    {
      title: "Vice Chairman / Dean of Academics",
      organization: "Officer Candidate School (OCS)",
      period: "2023 — 2025",
      icon: <BookOpen className="text-white" />,
      tier: "Legendary",
      achievements: [
        "Strategic Mentorship Lead",
        "Curriculum Adaptation",
        "Disciplinary Standards",
        "Public Accountability"
      ]
    },
    {
      title: "Commanding General",
      organization: "Philippine Air Force (PAF)",
      period: "2022 — 2023",
      icon: <Star className="text-white fill-white" />,
      tier: "Mythic",
      achievements: ["National Air Defense Strategy", "Fleet-Wide Commander", "Force Modernization", "Crisis Communication"]
    },
    {
      title: "Unit Commander",
      organization: "Presidential Security Forces",
      period: "2021 — 2022",
      icon: <Lock className="text-white" />,
      tier: "Guardian Elite",
      achievements: [
        "VVIP Asset Protection",
        "Pressure-Situational Ops",
        "Ground & Air Intercepts"
      ]
    },
    {
      title: "Developer & Executive Officer",
      organization: "Air Defense Command",
      period: "2022 — 2023",
      icon: <Cpu className="text-white" />,
      tier: "Legendary",
      achievements: ["Defense Systems Dev", "Network Optimization", "Strategic Coordination"]
    }
  ];

  const skills = [
    { name: "Strategic Mentorship", level: 99, color: "bg-emerald-500", icon: <Users size={14} /> },
    { name: "Dynamic Adaptability", level: 98, color: "bg-cyan-500", icon: <Wind size={14} /> },
    { name: "High-Pressure Command", level: 99, color: "bg-red-600", icon: <Gauge size={14} /> },
    { name: "Effective Communication", level: 96, color: "bg-blue-500", icon: <Radio size={14} /> }
  ];

  const weaknesses = [
    { 
      name: "Chrono-Management Constraint", 
      desc: "Resource conflict between high-intensity military work and academic progression. Overlapping 'In-Person' quests lead to stamina drain.",
      fix: "Equip 'Prioritization Engine' v2.0."
    },
    { 
      name: "Irregular Sleep Protocol", 
      desc: "Sleep cycle instability (fluctuating between 2, 4, and 8-hour recovery modes). Leads to random 'Fatigue' debuffs during long-haul missions.",
      fix: "Initialize 'Restoration.exe' schedule patch."
    }
  ];

  return (
    <div className={`min-h-screen font-mono p-4 md:p-8 flex flex-col items-center transition-colors duration-500 overflow-x-hidden ${powerUp ? 'bg-yellow-400' : 'bg-[#5c94fa]'} print:bg-white print:p-0`}>
      
      {/* PARALLAX DECO ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 print:hidden">
        <div 
          className="absolute top-20 left-10 w-32 h-16 bg-white/60 transition-transform duration-75"
          style={{ transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.01}px)`, clipPath: 'polygon(0 40%, 20% 40%, 20% 20%, 40% 20%, 40% 0, 60% 0, 60% 20%, 80% 20%, 80% 40%, 100% 40%, 100% 80%, 0 80%)' }}
        />
        <div 
          className="absolute top-40 right-20 w-48 h-20 bg-white/40 transition-transform duration-75 delay-75"
          style={{ transform: `translate(${mousePos.x * -0.03}px, ${mousePos.y * 0.02}px)`, clipPath: 'polygon(0 40%, 20% 40%, 20% 20%, 40% 20%, 40% 0, 60% 0, 60% 20%, 80% 20%, 80% 40%, 100% 40%, 100% 80%, 0 80%)' }}
        />
        <div 
          className="absolute bottom-0 w-[120%] h-32 bg-[#2ab13d] border-t-8 border-black transition-transform duration-100"
          style={{ transform: `translateX(${mousePos.x * -0.01}px)` }}
        />
      </div>

      {/* INTERACTIVE POWER-UP BOX */}
      <div 
        onClick={triggerPowerUp}
        className="fixed top-24 left-10 z-50 cursor-pointer animate-bounce hover:scale-110 active:scale-95 transition-all print:hidden"
      >
        <div className={`w-12 h-12 bg-[#f8e0a8] border-4 border-black flex items-center justify-center text-xl font-black shadow-[4px_4px_0px_0px_#000] ${powerUp ? 'animate-ping bg-yellow-200' : ''}`}>
          {powerUp ? <Star className="text-yellow-600 fill-yellow-600" /> : '?'}
        </div>
        {!powerUp && <div className="absolute -top-8 left-0 text-[10px] font-black bg-white px-1 border-2 border-black whitespace-nowrap">CLICK ME!</div>}
      </div>

      {/* TOP STAT BAR (HUD) */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-6 z-20 px-4 bg-black text-white p-3 border-4 border-white shadow-[8px_8px_0px_0px_#000] animate-[slideDown_0.5s] print:shadow-none print:border-black print:text-black print:bg-white">
        <div className="flex gap-4 md:gap-8">
          <div className="flex flex-col group cursor-default">
            <span className="text-[8px] text-yellow-400 font-black uppercase group-hover:animate-pulse print:text-black">Level</span>
            <span className="text-lg md:text-2xl font-black leading-none group-hover:text-yellow-400 transition-colors">MAX</span>
          </div>
          <div className="border-l-2 border-white/20 pl-4 flex flex-col print:border-black">
            <span className="text-[8px] text-yellow-400 font-black uppercase print:text-black">Mission Status</span>
            <span className="text-xs md:text-sm font-bold leading-none uppercase flex items-center gap-1 text-gray-400 print:text-black">
              <Shield size={12} className="animate-pulse print:hidden" /> COMPLETED
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[8px] text-yellow-400 font-black uppercase flex items-center gap-1 print:text-black">
            Total XP <Coins size={10} className="print:hidden" />
          </span>
          <span className="text-sm md:text-2xl font-black italic tracking-tighter text-white print:text-black">
            {score.toLocaleString()}
          </span>
        </div>
      </div>

      {/* MAIN GAME CONSOLE */}
      <div className={`w-full max-w-5xl bg-[#0038A8] border-[6px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,0.4)] relative z-10 animate-[bounceIn_0.8s_ease-out] print:shadow-none print:border-0 print:bg-white`}>
        
        <header className="bg-[#0052f5] p-6 md:p-10 border-b-[6px] border-black relative overflow-hidden group print:bg-white print:text-black">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-20 w-full animate-[scan_4s_linear_infinite] pointer-events-none print:hidden"></div>
          
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
            <div className="relative">
              {/* CLOUD MESSAGE - Adjusted Positioning: Side and Lower */}
              {showMessage && (
                <div className="absolute top-8 -right-52 md:top-12 md:-right-60 z-[60] animate-[cloudPop_0.4s_ease-out_both] pointer-events-none">
                  <div className="bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_#000] relative">
                    <p className="text-[11px] md:text-sm font-black text-black leading-tight uppercase italic whitespace-nowrap">
                      Yes. Sir/Ma'am<br/>im applying for a position
                    </p>
                    {/* Speech bubble tail - adjusted to point back to the center of the head from the side */}
                    <div className="absolute top-2 -left-4 w-6 h-6 bg-white border-l-4 border-t-4 border-black -rotate-45"></div>
                  </div>
                </div>
              )}

              <div className="w-32 h-32 md:w-48 md:h-48 bg-[#f8e0a8] p-1 border-4 border-black shadow-[6px_6px_0px_0px_#000] overflow-hidden group-hover:rotate-2 transition-transform duration-300 print:shadow-none">
                <img 
                  src={personalInfo.profileImageUrl} 
                  alt="Pilot" 
                  className={`w-full h-full object-cover [image-rendering:pixelated] transition-transform duration-700 ${powerUp ? 'scale-125' : 'group-hover:scale-110'}`} 
                />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-red-600 border-4 border-black p-2 animate-bounce print:hidden">
                <Zap size={20} className="text-white fill-white" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              <h1 className="text-4xl md:text-7xl font-black text-white [text-shadow:6px_6px_0px_#000] uppercase italic tracking-tighter group-hover:skew-x-[-2deg] transition-transform print:text-black print:[text-shadow:none]">
                {personalInfo.name}
              </h1>
              
              <div className="flex flex-wrap gap-3 justify-center md:justify-start print:text-black">
                <div className="bg-white text-black px-3 py-1 text-xs font-black border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-2 print:shadow-none">
                  <Mail size={14}/> {personalInfo.email}
                </div>
                <div className="bg-[#5865F2] text-white px-3 py-1 border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-2 text-xs font-black print:bg-white print:text-black print:shadow-none">
                  <MessageSquare size={14} /> {personalInfo.discord}
                </div>
                <div className="bg-[#00A2FF] text-white px-3 py-1 border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-2 text-xs font-black print:bg-white print:text-black print:shadow-none">
                  <Gamepad2 size={14} /> {personalInfo.roblox}
                </div>
              </div>

              <div className="hidden md:flex gap-6 mt-4 p-3 bg-black/40 border-2 border-white/10 backdrop-blur-sm print:bg-white print:border-black">
                <div className="flex flex-col">
                  <span className="text-[8px] text-orange-400 font-black uppercase print:text-black">Service</span>
                  <span className="text-xs text-white font-mono print:text-black tracking-tighter">ARMED_FORCES_PHILIPPINES</span>
                </div>
                <div className="flex flex-col border-l border-white/20 pl-6 print:border-black">
                  <span className="text-[8px] text-orange-400 font-black uppercase print:text-black">Current_Post</span>
                  <span className="text-xs text-white font-mono print:text-black">RETIRED_SQUADRON_COMMANDER</span>
                </div>
                <div className="flex flex-col border-l border-white/20 pl-6 print:border-black">
                  <span className="text-[8px] text-orange-400 font-black uppercase print:text-black">Security_Clearance</span>
                  <span className="text-xs text-white font-mono print:text-black">PRESIDENTIAL_LEVEL</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3">
          <aside className="p-6 space-y-8 bg-blue-900/60 border-r-[6px] border-black print:bg-white print:text-black print:border-black">
            <section>
              <h2 className="bg-white text-black px-3 py-1 text-xs font-black mb-4 uppercase inline-block border-4 border-black shadow-[4px_4px_0px_0px_#000] print:shadow-none">
                Summary
              </h2>
              <p className="text-xs font-bold text-white leading-relaxed bg-black/30 p-4 border-2 border-black print:text-black print:bg-white">
                {personalInfo.summary}
              </p>
            </section>

            <section>
              <h2 className="bg-[#FCD116] text-black px-3 py-1 text-xs font-black mb-4 uppercase inline-block border-4 border-black shadow-[4px_4px_0px_0px_#000] print:shadow-none">
                Skill Attributes
              </h2>
              <div className="space-y-5">
                {skills.map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between text-[10px] mb-1 font-black text-white uppercase tracking-widest print:text-black">
                      <span className="flex items-center gap-1">{skill.icon} {skill.name}</span>
                      <span>{skill.level}</span>
                    </div>
                    <div className="h-5 w-full bg-black p-1 border-2 border-white/20 relative overflow-hidden print:border-black print:bg-white">
                      <div 
                        className={`h-full ${skill.color} relative z-10 print:bg-slate-400`} 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="bg-[#2ab13d] text-white px-3 py-1 text-xs font-black mb-4 uppercase inline-block border-4 border-black shadow-[4px_4px_0px_0px_#000] print:shadow-none print:bg-white print:text-black">
                Linguistic Buffs
              </h2>
              <div className="flex flex-col gap-3">
                {personalInfo.languages.map((lang, i) => (
                  <div key={i} className={`bg-black p-2 border-2 ${lang.color} print:bg-white print:text-black print:border-black`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe size={14} className="print:text-black" />
                        <span className="text-[11px] font-black text-white uppercase tracking-tighter print:text-black">{lang.name}</span>
                      </div>
                    </div>
                    <div className="mt-1 text-[9px] font-black uppercase text-white/70 italic print:text-black">
                      Level: {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>

          <main className="lg:col-span-2 p-6 md:p-10 space-y-8 print:bg-white">
            <div className="flex gap-4 print:hidden">
              <button 
                onClick={() => setActiveTab('experience')}
                className={`flex-1 py-4 text-xs font-black uppercase border-4 border-black transition-all ${activeTab === 'experience' ? 'bg-[#FCD116] text-black translate-y-2' : 'bg-white text-black shadow-[6px_6px_0px_0px_#000] hover:translate-y-[-2px]'}`}
              >
                Mission Log
              </button>
              <button 
                onClick={() => setActiveTab('weaknesses')}
                className={`flex-1 py-4 text-xs font-black uppercase border-4 border-black transition-all ${activeTab === 'weaknesses' ? 'bg-red-500 text-white translate-y-2' : 'bg-white text-black shadow-[6px_6px_0px_0px_#000] hover:translate-y-[-2px]'}`}
              >
                Debrief Weakness
              </button>
            </div>

            <div className="bg-[#f8e0a8] p-8 border-[8px] border-black min-h-[450px] relative overflow-hidden print:bg-white print:border-4 print:min-h-0">
              {activeTab === 'experience' || window.matchMedia('print').matches ? (
                <div className="space-y-10">
                  {experience.map((job, idx) => (
                    <div key={idx} className="relative pl-12 border-l-4 border-black/20 print:border-black">
                      <div className={`absolute left-[-16px] top-0 ${job.tier === 'Mythic' ? 'bg-purple-600' : job.tier === 'Elite Combat' ? 'bg-orange-600' : job.tier === 'Guardian Elite' ? 'bg-blue-800' : 'bg-yellow-500'} w-8 h-8 border-4 border-black flex items-center justify-center rotate-45 print:hidden`}>
                        <div className="-rotate-45">{job.icon}</div>
                      </div>
                      <div className="mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest print:text-black">{job.period}</span>
                        </div>
                        <h3 className="text-2xl font-black uppercase tracking-tight leading-none mt-1 print:text-black">{job.title}</h3>
                        <div className="text-xs font-bold text-slate-600 uppercase mt-1 print:text-black">{job.organization}</div>
                      </div>
                      <div className="flex flex-wrap gap-3 mt-4">
                        {job.achievements.map((item, i) => (
                          <div key={i} className="bg-white p-2 border-2 border-black text-[10px] font-black flex items-center gap-2 uppercase print:shadow-none">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {weaknesses.map((w, idx) => (
                    <div key={idx} className="bg-white p-5 border-4 border-black shadow-[6px_6px_0px_0px_#000]">
                      <h4 className="font-black text-sm flex items-center gap-2 text-red-600 uppercase italic">
                        {w.name}
                      </h4>
                      <p className="text-xs font-bold mt-2 text-slate-700 leading-relaxed">{w.desc}</p>
                      <div className="mt-4 bg-green-50 p-2 border-2 border-green-600 text-[10px] font-black text-green-800 uppercase flex items-center gap-2">
                        Optimization: {w.fix}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>

        <footer className="bg-black p-8 border-t-4 border-white flex flex-col md:flex-row justify-between items-center gap-6 print:hidden">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-700 border-4 border-white flex items-center justify-center animate-[spin_4s_linear_infinite]">
              <Star size={24} className="text-yellow-400 fill-yellow-400" />
            </div>
            <div>
              <div className="text-[10px] text-white font-black uppercase tracking-[0.2em]">Autosave Active</div>
              <div className="text-blue-400 text-xs font-bold font-mono">LOCATION: PSF_TACTICAL_COMMAND</div>
            </div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={handleSaveGame}
              className="flex-1 md:flex-none bg-[#2ab13d] text-white text-xs font-black uppercase px-8 py-4 border-4 border-black shadow-[6px_6px_0px_0px_#1a1a1a] active:translate-y-2 active:shadow-none transition-all"
            >
              Save Game (PDF)
            </button>
            <button 
              onClick={handleLogout}
              className="flex-1 md:flex-none bg-red-600 text-white text-xs font-black uppercase px-8 py-4 border-4 border-black shadow-[6px_6px_0px_0px_#1a1a1a] active:translate-y-2 active:shadow-none transition-all"
            >
              Log Out
            </button>
          </div>
        </footer>
      </div>

      <p className="mt-12 mb-20 text-[10px] text-white font-black tracking-[0.3em] uppercase text-center [text-shadow:2px_2px_0px_#000] animate-pulse print:hidden">
        Sparkytheprincess is here? Crush mo ako noh?
      </p>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body { background: white !important; }
          .print\\:hidden { display: none !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
        @keyframes slideDown { 
          from { transform: translateY(-100%); opacity: 0; } 
          to { transform: translateY(0); opacity: 1; } 
        }
        @keyframes bounceIn { 
          0% { transform: scale(0.8); opacity: 0; } 
          70% { transform: scale(1.05); } 
          100% { transform: scale(1); opacity: 1; } 
        }
        @keyframes scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(400%); }
        }
        @keyframes cloudPop {
          0% { transform: scale(0) translateX(-20px); opacity: 0; }
          70% { transform: scale(1.1) translateX(5px); opacity: 1; }
          100% { transform: scale(1) translateX(0); opacity: 1; }
        }
      `}} />
    </div>
  );
};

export default App;
