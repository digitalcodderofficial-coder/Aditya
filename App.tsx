import React, { useState, useMemo, useEffect } from 'react';
import { LabelData, LabelStyle } from './types';
import { STYLES, DEFAULT_INPUT, FONTS } from './constants';
import Sheet from './components/Sheet';

const App: React.FC = () => {
  const [rawInput, setRawInput] = useState(DEFAULT_INPUT);
  const [selectedStyleId, setSelectedStyleId] = useState(STYLES[0].id);
  const [selectedFont, setSelectedFont] = useState(FONTS[0].family);
  const [eventDate, setEventDate] = useState('03-02-2026');
  const [eventTitle, setEventTitle] = useState('WEDDING CEREMONY');
  const [entryQuantities, setEntryQuantities] = useState<Record<string, number>>({});
  const [previewScale, setPreviewScale] = useState(0.5); // Default 50% zoom for better visibility

  const baseEntries = useMemo(() => {
    const lines = rawInput.split('\n').filter(l => l.trim().length > 0);
    return lines.map((line, index) => {
      const parts = line.split('->');
      const namesPart = parts[0].replace(/^\d+[\)\.]\s*/, '').trim();
      const qtyPart = parts[1] ? parts[1].replace(/SET/gi, '').replace(/SHEETS/gi, '').replace(/SHEET/gi, '').trim() : '1';
      const quantity = parseInt(qtyPart, 10) || 1;
      
      const wedsKeywords = ['WEDS', '&', 'AND', '+', 'AUR'];
      let foundSeparator = '';
      for(const kw of wedsKeywords) {
        const regex = new RegExp(`\\s${kw}\\s`, 'i');
        if(namesPart.toUpperCase().match(regex) || namesPart.toUpperCase().includes(` ${kw} `)) {
          foundSeparator = kw;
          break;
        }
      }

      const isWeds = foundSeparator !== '';
      let name1 = namesPart;
      let name2 = '';

      if (isWeds) {
        const regex = new RegExp(`\\s${foundSeparator}\\s`, 'i');
        const nameSplit = namesPart.split(regex);
        name1 = nameSplit[0].trim();
        name2 = (nameSplit[1] || '').trim();
      }
      
      return {
        id: `entry-${index}-${namesPart.substring(0, 5)}`,
        name1,
        name2,
        isSingleName: !isWeds,
        parsedQuantity: quantity
      };
    });
  }, [rawInput]);

  useEffect(() => {
    const newQuants: Record<string, number> = {};
    baseEntries.forEach(entry => {
      newQuants[entry.id] = entry.parsedQuantity;
    });
    setEntryQuantities(newQuants);
  }, [baseEntries]);

  const updateQuantity = (id: string, delta: number) => {
    setEntryQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const sheets = useMemo(() => {
    const s: LabelData[][] = [];
    baseEntries.forEach((entry) => {
      const pageCount = entryQuantities[entry.id] !== undefined ? entryQuantities[entry.id] : entry.parsedQuantity;
      for (let p = 0; p < pageCount; p++) {
        const fullSheet: LabelData[] = [];
        for (let l = 0; l < 15; l++) {
          fullSheet.push({
            id: `${entry.id}-p${p}-l${l}`,
            name1: entry.name1,
            name2: entry.name2,
            isSingleName: entry.isSingleName,
            quantity: 1
          });
        }
        s.push(fullSheet);
      }
    });
    return s;
  }, [baseEntries, entryQuantities]);

  const selectedStyle = STYLES.find(s => s.id === selectedStyleId) || STYLES[0];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#030712] text-slate-200 overflow-hidden">
      {/* PROFESSIONAL PRODUCTION SIDEBAR */}
      <aside className="no-print w-full lg:w-[480px] bg-[#0f172a]/95 backdrop-blur-2xl h-screen flex flex-col sticky top-0 border-r border-white/5 shadow-[20px_0_50px_rgba(0,0,0,0.5)] z-50">
        <div className="p-8 pb-0">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-14 h-14 bg-gradient-to-tr from-red-600 via-red-500 to-orange-500 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-2xl">M</div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tighter uppercase italic bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Manish Print Pro</h1>
              <p className="text-[9px] text-red-500 uppercase tracking-[0.4em] font-black">Industrial Label Engine v7.0</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Header Title</label>
              <input type="text" value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:ring-2 focus:ring-red-500 outline-none transition-all shadow-lg text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Event Date</label>
              <input type="text" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-lg text-sm" />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 space-y-8 pb-10 custom-scrollbar">
          
          {/* Section: Zoom Control (Fix for Left/Right view) */}
          <section className="space-y-4 bg-slate-800/20 p-4 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Preview Zoom: {Math.round(previewScale * 100)}%</label>
              <button onClick={() => setPreviewScale(0.5)} className="text-[10px] text-red-500 font-bold uppercase underline">Reset</button>
            </div>
            <input 
              type="range" 
              min="0.2" 
              max="1.0" 
              step="0.05" 
              value={previewScale} 
              onChange={(e) => setPreviewScale(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
            <p className="text-[10px] text-slate-500 italic">Sheet bada hone ke karan zoom out karke check karein.</p>
          </section>

          {/* Section 1: Typography Studio */}
          <section className="space-y-4">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-3">
              1. Typography Studio (35 Fonts)
              <div className="h-px flex-1 bg-white/5" />
            </label>
            <div className="grid grid-cols-2 gap-2 h-48 overflow-y-auto p-2 bg-black/20 rounded-2xl border border-white/5 custom-scrollbar">
              {FONTS.map((font, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedFont(font.family)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    selectedFont === font.family 
                    ? 'border-red-500 bg-red-500/20 text-white' 
                    : 'border-white/5 bg-slate-800/40 text-slate-400 hover:bg-slate-800'
                  }`}
                  style={{ fontFamily: font.family }}
                >
                  <span className="text-sm">{font.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Section 2: Data Entry */}
          <section className="space-y-4">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">2. Production Queue</label>
            <textarea 
              className="w-full h-36 bg-slate-900/50 border border-white/10 rounded-2xl p-4 text-[13px] text-slate-300 font-mono leading-relaxed focus:border-red-500 outline-none transition-all" 
              value={rawInput} 
              onChange={(e) => setRawInput(e.target.value)} 
              placeholder="Paste wedding list here..."
              spellCheck={false} 
            />
          </section>

          {/* Section 3: Batch Counter */}
          {baseEntries.length > 0 && (
            <section className="space-y-4">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1 flex items-center gap-3">
                3. Precise Sheet Control (15/Sheet)
                <div className="h-px flex-1 bg-white/5" />
              </label>
              <div className="space-y-2">
                {baseEntries.map(entry => (
                  <div key={entry.id} className="group flex items-center justify-between bg-slate-800/20 border border-white/5 p-4 rounded-2xl transition-all">
                    <div className="flex-1 min-w-0 mr-4">
                      <p className="text-[12px] font-black text-white uppercase truncate">
                        {entry.name1} {entry.name2 ? `& ${entry.name2}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 bg-black/40 p-1.5 rounded-xl border border-white/5">
                      <button onClick={() => updateQuantity(entry.id, -1)} className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center font-bold">-</button>
                      <span className="text-sm font-black text-white w-8 text-center">{entryQuantities[entry.id] ?? entry.parsedQuantity}</span>
                      <button onClick={() => updateQuantity(entry.id, 1)} className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold shadow-lg shadow-red-600/20">+</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 4: Premium Design Gallery */}
          <section className="space-y-4 pb-5">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">4. Select Base Style (20 Options)</label>
            <div className="grid grid-cols-1 gap-3">
              {STYLES.map(style => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyleId(style.id)}
                  className={`group relative flex items-center gap-4 p-4 rounded-2xl border-2 transition-all overflow-hidden ${
                    selectedStyleId === style.id ? 'border-red-600 bg-red-600/10' : 'border-white/5 bg-slate-900/40 hover:border-white/20'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center shadow-2xl" 
                       style={{ background: `linear-gradient(135deg, ${style.primaryColor}, ${style.secondaryColor})` }}>
                    <span className="text-white text-[9px] font-black">PRO</span>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-[12px] font-black text-white uppercase tracking-tight">{style.name}</p>
                  </div>
                  {selectedStyleId === style.id && (
                    <div className="bg-red-600 rounded-full p-1.5 shadow-lg shadow-red-600/50">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Global Action Footer */}
        <div className="p-6 bg-[#0f172a] border-t border-white/10">
          <button 
            onClick={() => window.print()} 
            className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white py-5 rounded-2xl font-black text-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-3 group"
          >
            <span className="tracking-tighter uppercase italic">Print {sheets.length} Sheets</span>
            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </button>
        </div>
      </aside>

      {/* LUXURY CANVAS PREVIEW AREA */}
      <main className="flex-1 bg-[#030712] overflow-auto p-4 lg:p-20 flex flex-col items-center gap-12 print:p-0 print:bg-white custom-scrollbar scroll-smooth">
        {sheets.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-xl">
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 italic">Workspace Ready</h2>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-[0.2em]">Manish bhai, list daalein aur font select karein!</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-32">
            {sheets.map((sheetLabels, idx) => (
              <div key={`s-${idx}`} className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-10 duration-700">
                <div className="no-print mb-6 px-8 py-3 rounded-full bg-white/5 border border-white/10 flex items-center gap-4 backdrop-blur-md">
                  <span className="text-[12px] font-black text-slate-300 uppercase tracking-[0.3em]">Sheet {idx + 1} / {sheets.length}</span>
                </div>
                {/* Scale wrapper for preview */}
                <div 
                  className="print:scale-100 origin-top" 
                  style={{ transform: `scale(${previewScale})`, marginBottom: `-${(1 - previewScale) * 18}in` }}
                >
                  <Sheet 
                    labels={sheetLabels} 
                    style={selectedStyle} 
                    eventDate={eventDate} 
                    eventTitle={eventTitle} 
                    globalFont={selectedFont} 
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 20px; }
        @media print {
            .no-print { display: none !important; }
            body { background: white !important; margin: 0 !important; overflow: visible !important; }
            .canvas-sheet { box-shadow: none !important; margin: 0 !important; transform: none !important; }
            main { padding: 0 !important; overflow: visible !important; display: block !important; }
            div[style*="transform"] { transform: none !important; margin-bottom: 0 !important; }
        }
      `}</style>
    </div>
  );
};

export default App;