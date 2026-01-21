<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SQL3D - Tactical Portfolio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link rel="stylesheet" href="style.css">
</head>
<body class="min-h-screen font-mono p-4 md:p-8 flex flex-col items-center transition-colors duration-500 overflow-x-hidden bg-[#5c94fa]">

    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0 print:hidden">
        <div id="cloud1" class="absolute top-20 left-10 w-32 h-16 bg-white/60 transition-transform duration-75"></div>
        <div id="cloud2" class="absolute top-40 right-20 w-48 h-20 bg-white/40 transition-transform duration-75"></div>
        <div id="ground" class="absolute bottom-0 w-[120%] h-32 bg-[#2ab13d] border-t-8 border-black transition-transform duration-100"></div>
    </div>

    <div id="power-up-box" class="fixed top-24 left-10 z-50 cursor-pointer animate-bounce hover:scale-110 active:scale-95 transition-all print:hidden">
        <div class="w-12 h-12 bg-[#f8e0a8] border-4 border-black flex items-center justify-center text-xl font-black shadow-[4px_4px_0px_0px_#000]">?</div>
        <div class="absolute -top-8 left-0 text-[10px] font-black bg-white px-1 border-2 border-black whitespace-nowrap">CLICK ME!</div>
    </div>

    <div class="w-full max-w-5xl flex justify-between items-center mb-6 z-20 px-4 bg-black text-white p-3 border-4 border-white shadow-[8px_8px_0px_0px_#000] print:shadow-none print:border-black print:text-black print:bg-white">
        <div class="flex gap-4 md:gap-8">
            <div class="flex flex-col group cursor-default">
                <span class="text-[8px] text-yellow-400 font-black uppercase">Level</span>
                <span class="text-lg md:text-2xl font-black leading-none">MAX</span>
            </div>
            <div class="border-l-2 border-white/20 pl-4 flex flex-col">
                <span class="text-[8px] text-yellow-400 font-black uppercase">Mission Status</span>
                <span class="text-xs md:text-sm font-bold leading-none uppercase flex items-center gap-1 text-gray-400">
                    <i data-lucide="shield" class="w-3 h-3"></i> COMPLETED
                </span>
            </div>
        </div>
        <div class="flex flex-col items-end">
            <span class="text-[8px] text-yellow-400 font-black uppercase flex items-center gap-1">Total XP <i data-lucide="coins" class="w-2.5 h-2.5"></i></span>
            <span id="score-display" class="text-sm md:text-2xl font-black italic tracking-tighter text-white">45,600</span>
        </div>
    </div>

    <div class="w-full max-w-5xl bg-[#0038A8] border-[6px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,0.4)] relative z-10 print:shadow-none print:border-0 print:bg-white">
        
        <header class="bg-[#0052f5] p-6 md:p-10 border-b-[6px] border-black relative overflow-hidden print:bg-white">
            <div class="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-20 w-full scanline pointer-events-none print:hidden"></div>
            
            <div class="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
                <div class="relative">
                    <div id="speech-bubble" class="hidden absolute top-8 -right-52 md:top-12 md:-right-60 z-[60] animate-pop pointer-events-none">
                        <div class="bg-white border-4 border-black p-4 shadow-[8px_8px_0px_0px_#000] relative text-black">
                            <p class="text-[11px] md:text-sm font-black leading-tight uppercase italic whitespace-nowrap">Yes. Sir/Ma'am<br/>im applying for a position</p>
                            <div class="absolute top-2 -left-4 w-6 h-6 bg-white border-l-4 border-t-4 border-black -rotate-45"></div>
                        </div>
                    </div>
                    <div class="w-32 h-32 md:w-48 md:h-48 bg-[#f8e0a8] p-1 border-4 border-black shadow-[6px_6px_0px_0px_#000] overflow-hidden">
                        <img id="profile-img" src="https://cdn.discordapp.com/attachments/1260649732292870144/1463403124659064842/SQL3D.png?ex=6971b3dd&is=6970625d&hm=c522f2e29e514f2fa64a8bc4ef2e9b8be230aac4ec99fce2d5586026ad7cfe1f&" class="w-full h-full object-cover transition-transform duration-700">
                    </div>
                </div>

                <div class="flex-1 text-center md:text-left space-y-4">
                    <h1 class="text-4xl md:text-7xl font-black text-white [text-shadow:6px_6px_0px_#000] uppercase italic tracking-tighter">SQL3D</h1>
                    <div class="flex flex-wrap gap-3 justify-center md:justify-start">
                        <div class="bg-white text-black px-3 py-1 text-xs font-black border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-2">
                            <i data-lucide="mail" class="w-3.5 h-3.5"></i> sleepygaming66@gmail.com
                        </div>
                        <div class="bg-[#5865F2] text-white px-3 py-1 border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center gap-2 text-xs font-black">
                            <i data-lucide="message-square" class="w-3.5 h-3.5"></i> sql3d
                        </div>
                    </div>
                </div>
            </div>
        </header>

        <div class="grid grid-cols-1 lg:grid-cols-3">
            <aside id="sidebar" class="p-6 space-y-8 bg-blue-900/60 border-r-[6px] border-black text-white print:bg-white print:text-black">
                </aside>

            <main class="lg:col-span-2 p-6 md:p-10 space-y-8">
                <div class="flex gap-4 print:hidden">
                    <button id="btn-exp" onclick="switchTab('experience')" class="flex-1 py-4 text-xs font-black uppercase border-4 border-black transition-all">Mission Log</button>
                    <button id="btn-weak" onclick="switchTab('weaknesses')" class="flex-1 py-4 text-xs font-black uppercase border-4 border-black transition-all">Debrief Weakness</button>
                </div>

                <div id="main-content" class="bg-[#f8e0a8] p-8 border-[8px] border-black min-h-[450px] relative text-black print:bg-white print:border-4">
                    </div>
            </main>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>