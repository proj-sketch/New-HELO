import { useState } from "react";

const C = {
  ink: "#0F0E0C", ink2: "#1E1C18", muted: "#6B6860",
  borderL: "#E8E4DC", sand: "#F5F1E8", cream: "#FDFAF4",
  green: "#1A6B47", greenL: "#E8F4EE", greenM: "#2E8B5A",
  accent: "#D4A843", accentL: "#FBF3E0", white: "#FFFFFF",
  danger: "#C0392B", dangerL: "#FDECEA",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: ${C.cream}; color: ${C.ink}; -webkit-font-smoothing: antialiased; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
  @keyframes ticker { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes slideIn { from{opacity:0;transform:translateX(28px)} to{opacity:1;transform:translateX(0)} }
  @keyframes checkPop { 0%{transform:scale(0) rotate(-12deg);opacity:0} 70%{transform:scale(1.15) rotate(3deg);opacity:1} 100%{transform:scale(1) rotate(0);opacity:1} }
  @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-5px)} 40%,80%{transform:translateX(5px)} }
  .fade-up  { animation: fadeUp .65s ease both; }
  .fade-in  { animation: fadeIn .4s ease both; }
  .slide-in { animation: slideIn .4s ease both; }
  .shake    { animation: shake .35s ease both; }
  .nav-link { color:${C.muted}; font-size:14px; transition:color .2s; cursor:pointer; }
  .nav-link:hover { color:${C.ink}; }
  .btn-primary { background:${C.green}; color:#fff; border:none; border-radius:6px; padding:12px 28px; font-family:'DM Sans',sans-serif; font-size:14px; font-weight:500; cursor:pointer; transition:background .2s,transform .15s; }
  .btn-primary:hover { background:${C.greenM}; transform:translateY(-1px); }
  .btn-primary:disabled { opacity:.4; cursor:not-allowed; transform:none; }
  .btn-outline { background:transparent; color:${C.ink}; border:1.5px solid ${C.borderL}; border-radius:6px; padding:11px 24px; font-family:'DM Sans',sans-serif; font-size:14px; cursor:pointer; transition:border-color .2s,background .2s; }
  .btn-outline:hover { border-color:${C.ink}; background:${C.sand}; }
  .tag { display:inline-flex; align-items:center; gap:6px; background:${C.greenL}; color:${C.green}; border-radius:100px; padding:5px 14px; font-size:12px; font-weight:500; letter-spacing:.04em; text-transform:uppercase; }
  .form-label { display:block; font-size:13px; font-weight:500; color:${C.ink}; margin-bottom:7px; }
  .form-label .req { color:${C.danger}; margin-left:2px; }
  .form-hint { font-size:12px; color:${C.muted}; margin-top:5px; }
  .form-err  { font-size:12px; color:${C.danger}; margin-top:5px; display:flex; align-items:center; gap:4px; }
  .form-input, .form-textarea {
    width:100%; background:#fff; border:1.5px solid ${C.borderL}; border-radius:8px;
    padding:11px 14px; font-family:'DM Sans',sans-serif; font-size:14px; color:${C.ink};
    outline:none; transition:border-color .2s,box-shadow .2s; resize:none;
  }
  .form-input:focus, .form-textarea:focus { border-color:${C.green}; box-shadow:0 0 0 3px ${C.greenL}; }
  .form-input.error, .form-textarea.error { border-color:${C.danger}; box-shadow:0 0 0 3px ${C.dangerL}; }
  .form-input::placeholder, .form-textarea::placeholder { color:#C4BFB5; }
  .radio-card { display:flex; align-items:flex-start; gap:14px; padding:16px; border:1.5px solid ${C.borderL}; border-radius:10px; cursor:pointer; transition:border-color .2s,background .2s; background:#fff; }
  .radio-card:hover { border-color:${C.green}; background:${C.greenL}; }
  .radio-card.selected { border-color:${C.green}; background:${C.greenL}; }
  .radio-dot { width:18px; height:18px; border-radius:50%; border:2px solid ${C.borderL}; flex-shrink:0; display:flex; align-items:center; justify-content:center; transition:border-color .2s; margin-top:2px; }
  .radio-card.selected .radio-dot { border-color:${C.green}; background:${C.green}; }
  .radio-card.selected .radio-dot::after { content:''; width:6px; height:6px; border-radius:50%; background:#fff; }
  .check-item { display:flex; align-items:center; gap:10px; padding:9px 13px; border:1.5px solid ${C.borderL}; border-radius:8px; cursor:pointer; transition:all .2s; background:#fff; font-size:13px; }
  .check-item:hover { border-color:${C.green}; background:${C.greenL}; }
  .check-item.checked { border-color:${C.green}; background:${C.greenL}; color:${C.green}; font-weight:500; }
  .check-box { width:17px; height:17px; border-radius:4px; border:2px solid ${C.borderL}; flex-shrink:0; display:flex; align-items:center; justify-content:center; transition:all .2s; }
  .check-item.checked .check-box { border-color:${C.green}; background:${C.green}; }
  .lang-chip { padding:7px 14px; border-radius:100px; border:1.5px solid ${C.borderL}; background:#fff; font-size:13px; cursor:pointer; transition:all .2s; user-select:none; }
  .lang-chip:hover { border-color:${C.green}; background:${C.greenL}; color:${C.green}; }
  .lang-chip.active { border-color:${C.green}; background:${C.greenL}; color:${C.green}; font-weight:500; }
  .progress-bar { height:3px; background:${C.borderL}; border-radius:2px; overflow:hidden; }
  .progress-fill { height:100%; background:${C.green}; border-radius:2px; transition:width .5s ease; }
  .ticker-wrap { overflow:hidden; }
  .ticker-inner { display:flex; width:max-content; animation:ticker 32s linear infinite; }
  .ticker-item { white-space:nowrap; padding:0 28px; font-family:'DM Mono',monospace; font-size:11px; letter-spacing:.08em; color:${C.muted}; text-transform:uppercase; }
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-thumb { background:${C.borderL}; border-radius:3px; }
`;

// ── Shared small components ───────────────────────────────────────────────────
const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M1.5 5.5L4 8L9.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ArrowIcon = ({ left }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: left ? "rotate(180deg)" : "none" }}>
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ErrIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5.5" stroke="#C0392B"/>
    <path d="M6 3.5v3M6 8v.5" stroke="#C0392B" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

// ── Validation helpers ────────────────────────────────────────────────────────
const validators = {
  ownerName:  v => !v.trim() ? "Name is required" : /\d/.test(v) ? "Name cannot contain numbers" : "",
  email:      v => !v.trim() ? "Email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "Enter a valid email address" : "",
  phone:      v => !v.trim() ? "Phone number is required" : !/^\+?[0-9\s\-()]{7,15}$/.test(v.trim()) ? "Enter a valid phone number (digits only)" : "",
  bizName:    v => !v.trim() ? "Business name is required" : "",
  vertical:   v => !v ? "Please select a business type" : "",
  city:       v => !v.trim() ? "City is required" : /\d/.test(v) ? "City name cannot contain numbers" : "",
  state:      v => v && /\d/.test(v) ? "State name cannot contain numbers" : "",
  waNumber:   v => !v.trim() ? "WhatsApp number is required" : !/^\+?[0-9\s\-()]{7,15}$/.test(v.trim()) ? "Enter a valid WhatsApp number (digits only)" : "",
  price:      v => v && !/^\d*\.?\d*$/.test(v) ? "Price must be a number" : "",
};

function useField(init, key) {
  const [val, setVal] = useState(init);
  const [err, setErr] = useState("");
  const validate = () => {
    const e = validators[key] ? validators[key](val) : "";
    setErr(e); return !e;
  };
  const onChange = (e) => { setVal(e.target.value); if (err) setErr(""); };
  return { val, setVal, err, setErr, validate, onChange };
}

function Field({ label, required, hint, error, children }) {
  return (
    <div>
      <label className="form-label">{label}{required && <span className="req">*</span>}</label>
      {children}
      {error ? <div className="form-err"><ErrIcon />{error}</div> : hint ? <p className="form-hint">{hint}</p> : null}
    </div>
  );
}

// Phone input — only allows +, digits, spaces, dashes, parens
function PhoneInput({ value, onChange, onBlur, placeholder, className, style }) {
  const handleKeyDown = (e) => {
    const allowed = ["Backspace","Delete","ArrowLeft","ArrowRight","Tab","Home","End","+","-","(",")","Space"," "];
    if (allowed.includes(e.key)) return;
    if (!/^\d$/.test(e.key)) e.preventDefault();
  };
  return <input className={className} style={style} type="tel" value={value} onChange={onChange} onBlur={onBlur} onKeyDown={handleKeyDown} placeholder={placeholder} maxLength={15} />;
}

// Price input — only digits and one decimal point
function PriceInput({ value, onChange, placeholder, className }) {
  const handleKeyDown = (e) => {
    const allowed = ["Backspace","Delete","ArrowLeft","ArrowRight","Tab","Home","End","."];
    if (allowed.includes(e.key)) return;
    if (!/^\d$/.test(e.key)) e.preventDefault();
    if (e.key === "." && value.includes(".")) e.preventDefault();
  };
  return <input className={className} type="text" inputMode="decimal" value={value} onChange={onChange} onKeyDown={handleKeyDown} placeholder={placeholder} />;
}

// Text-only input (no numbers)
function TextOnlyInput({ value, onChange, onBlur, placeholder, className }) {
  const handleKeyDown = (e) => {
    if (/^\d$/.test(e.key)) e.preventDefault();
  };
  return <input className={className} type="text" value={value} onChange={onChange} onBlur={onBlur} onKeyDown={handleKeyDown} placeholder={placeholder} />;
}

// ── Languages list ────────────────────────────────────────────────────────────
const ALL_LANGUAGES = [
  "Hindi","English","Hinglish (mix)","Tamil","Telugu","Kannada","Malayalam",
  "Marathi","Bengali","Gujarati","Punjabi","Urdu","Odia","Assamese",
  "Sanskrit","Konkani","Sindhi","Dogri","Maithili","Kashmiri","Nepali","Manipuri",
  "Bodo","Santhali","Any language",
];

const VERTICALS = [
  "Salon / Spa","Clinic / Doctor","Restaurant / Cafe","Tutor / Coaching",
  "Shop / Store","Freelancer / Agency","Real Estate","Event Planner","Other",
];

const STEPS = [
  { id:"basics",   label:"About you" },
  { id:"business", label:"Your business" },
  { id:"services", label:"Services" },
  { id:"whatsapp", label:"WhatsApp" },
  { id:"review",   label:"Review" },
];

// ── LANDING PAGE ──────────────────────────────────────────────────────────────
function LandingPage({ onStart }) {
  const verticals = [
    {icon:"✂️",name:"Salons"},{icon:"🏥",name:"Clinics"},
    {icon:"🍽️",name:"Restaurants"},{icon:"📚",name:"Tutors"},
    {icon:"🛒",name:"Shops"},{icon:"🏋️",name:"Coaches"},
    {icon:"🏠",name:"Real estate"},{icon:"🎉",name:"Event planners"},
  ];
  const how = [
    {n:"01",title:"Tell us about your business",body:"Fill a simple form — your services, hours, prices, and how you want your AI to sound."},
    {n:"02",title:"Provide your WhatsApp Business number",body:"Share the number your customers already know. We connect HELO's AI to it directly."},
    {n:"03",title:"Go live in minutes",body:"Every customer who messages your number gets an instant, intelligent reply — 24 hours a day, in their language."},
  ];
  const ticker = ["WhatsApp AI","Voice agents","24/7 responses","Zero app installs","Hindi & English","Instant setup","Any business","Real actions"];

  return (
    <div>
      {/* NAV */}
      <nav style={{ position:"sticky",top:0,zIndex:100,background:"rgba(253,250,244,.94)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${C.borderL}` }}>
        <div style={{ maxWidth:1100,margin:"0 auto",padding:"0 24px",height:60,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div style={{ display:"flex",alignItems:"center",gap:8 }}>
            <div style={{ width:28,height:28,background:C.green,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <span style={{ color:"#fff",fontSize:13,fontWeight:700,fontFamily:"'Playfair Display',serif" }}>H</span>
            </div>
            <span style={{ fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:600,color:C.ink }}>HELO</span>
          </div>
          <div style={{ display:"flex",gap:28 }}>
            {["How it works","Verticals","Pricing"].map(l=><span key={l} className="nav-link">{l}</span>)}
          </div>
          <div style={{ display:"flex",gap:10 }}>
            <button className="btn-outline" style={{ padding:"8px 18px",fontSize:13 }}>Sign in</button>
            <button className="btn-primary" style={{ padding:"8px 18px",fontSize:13 }} onClick={onStart}>Get started</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth:1100,margin:"0 auto",padding:"80px 24px 60px",display:"grid",gridTemplateColumns:"1fr 400px",gap:64,alignItems:"center" }}>
        <div>
          <div className="tag fade-up" style={{ marginBottom:24,animationDelay:"0ms" }}>
            <div style={{ width:6,height:6,borderRadius:"50%",background:C.green,animation:"pulse 2s ease infinite" }}/>
            Now live — zero waitlist
          </div>
          <h1 className="fade-up" style={{ fontFamily:"'Playfair Display',serif",fontSize:"clamp(34px,5vw,56px)",fontWeight:700,lineHeight:1.08,letterSpacing:"-.03em",color:C.ink,marginBottom:24,animationDelay:"80ms" }}>
            Your business,<br/><span style={{ color:C.green }}>always answering.</span>
          </h1>
          <p className="fade-up" style={{ fontSize:17,lineHeight:1.7,color:C.muted,maxWidth:460,marginBottom:36,animationDelay:"160ms" }}>
            HELO gives any business an AI that handles every customer conversation on WhatsApp — booking, ordering, answering — without any new app.
          </p>
          <div className="fade-up" style={{ display:"flex",gap:12,alignItems:"center",animationDelay:"240ms" }}>
            <button className="btn-primary" style={{ fontSize:15,padding:"13px 32px" }} onClick={onStart}>Onboard your business</button>
            <span style={{ fontSize:13,color:C.muted }}>Free to start · live in 10 min</span>
          </div>
          <div className="fade-up" style={{ marginTop:32,display:"flex",gap:24,animationDelay:"320ms" }}>
            {["No app install","Hindi + English","24/7 AI replies"].map(f=>(
              <div key={f} style={{ display:"flex",alignItems:"center",gap:6,fontSize:13,color:C.muted }}>
                <span style={{ color:C.green }}><CheckIcon/></span>{f}
              </div>
            ))}
          </div>
        </div>

        {/* Chat mockup */}
        <div className="fade-up" style={{ animationDelay:"200ms" }}>
          <div style={{ background:C.sand,borderRadius:20,padding:4,border:`1px solid ${C.borderL}` }}>
            <div style={{ background:"#ECE5DD",borderRadius:16,overflow:"hidden" }}>
              <div style={{ background:"#075E54",padding:"14px 16px",display:"flex",alignItems:"center",gap:12 }}>
                <div style={{ width:38,height:38,borderRadius:"50%",background:"#25D366",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:15,fontWeight:600 }}>G</div>
                <div>
                  <div style={{ color:"#fff",fontSize:14,fontWeight:500 }}>Glow Salon</div>
                  <div style={{ color:"#B2DFDB",fontSize:11 }}>AI · online now</div>
                </div>
              </div>
              <div style={{ padding:"16px 12px",display:"flex",flexDirection:"column",gap:8,minHeight:260 }}>
                {[
                  {from:"user", text:"Hi, kya kal 11 baje hair cut available hai?"},
                  {from:"ai",   text:"Namaste! 🌟 Haan, kal 11am ka slot available hai.\n\nHair Cut — ₹200 · ~30 min\n\nConfirm karein?"},
                  {from:"user", text:"Yes please"},
                  {from:"ai",   text:"✅ Booked! Kal 11am — Glow Salon\n\nReminder subah milega. 😊"},
                ].map((m,i)=>(
                  <div key={i} style={{ display:"flex",justifyContent:m.from==="user"?"flex-end":"flex-start",animation:`fadeUp .4s ease ${i*100}ms both` }}>
                    <div style={{ maxWidth:"76%",padding:"9px 12px",borderRadius:m.from==="user"?"12px 12px 3px 12px":"12px 12px 12px 3px",background:m.from==="user"?"#DCF8C6":"#fff",fontSize:13,lineHeight:1.55,color:"#111",whiteSpace:"pre-line",boxShadow:"0 1px 2px rgba(0,0,0,.07)" }}>{m.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p style={{ textAlign:"center",fontSize:12,color:C.muted,marginTop:10 }}>Real conversation · AI booked a salon appointment in Hindi</p>
        </div>
      </section>

      {/* TICKER */}
      <div style={{ background:C.sand,borderTop:`1px solid ${C.borderL}`,borderBottom:`1px solid ${C.borderL}`,padding:"11px 0",overflow:"hidden" }}>
        <div className="ticker-inner">
          {[...ticker,...ticker].map((t,i)=>(
            <span key={i} className="ticker-item">{t}<span style={{ color:C.accent,margin:"0 4px" }}>×</span></span>
          ))}
        </div>
      </div>

      {/* VERTICALS */}
      <section style={{ maxWidth:1100,margin:"0 auto",padding:"72px 24px" }}>
        <div style={{ textAlign:"center",marginBottom:44 }}>
          <p style={{ fontSize:12,fontWeight:500,color:C.green,letterSpacing:".1em",textTransform:"uppercase",marginBottom:10 }}>Works for</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:600,color:C.ink,letterSpacing:"-.02em" }}>Every business with customers</h2>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10 }}>
          {verticals.map(v=>(
            <div key={v.name} style={{ background:"#fff",border:`1px solid ${C.borderL}`,borderRadius:12,padding:"22px 18px",textAlign:"center",transition:"border-color .2s,transform .2s",cursor:"default" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=C.green;e.currentTarget.style.transform="translateY(-2px)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.borderL;e.currentTarget.style.transform="translateY(0)";}}>
              <div style={{ fontSize:26,marginBottom:8 }}>{v.icon}</div>
              <div style={{ fontSize:14,fontWeight:500,color:C.ink }}>{v.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background:C.ink,padding:"80px 24px" }}>
        <div style={{ maxWidth:1100,margin:"0 auto" }}>
          <div style={{ textAlign:"center",marginBottom:52 }}>
            <p style={{ fontSize:12,fontWeight:500,color:C.accent,letterSpacing:".1em",textTransform:"uppercase",marginBottom:10 }}>How it works</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:600,color:"#fff",letterSpacing:"-.02em" }}>Three steps to always-on</h2>
          </div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:0 }}>
            {how.map((item,i)=>(
              <div key={i} style={{ padding:"36px 32px",borderLeft:i>0?`1px solid #2E2C28`:"none" }}>
                <div style={{ fontFamily:"'DM Mono',monospace",fontSize:11,color:C.accent,letterSpacing:".12em",marginBottom:18 }}>{item.n}</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif",fontSize:21,fontWeight:500,color:"#fff",marginBottom:12,lineHeight:1.25 }}>{item.title}</h3>
                <p style={{ fontSize:14,lineHeight:1.7,color:"#7C7A74" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background:C.green,padding:"64px 24px",textAlign:"center" }}>
        <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:36,fontWeight:700,color:"#fff",letterSpacing:"-.02em",marginBottom:14 }}>Ready to go live?</h2>
        <p style={{ fontSize:16,color:"rgba(255,255,255,.72)",marginBottom:30 }}>Your business AI is 10 minutes away. No tech team needed.</p>
        <button className="btn-primary" style={{ background:"#fff",color:C.green,fontSize:15,padding:"13px 40px",fontWeight:600 }} onClick={onStart}>
          Onboard your business →
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{ background:C.ink2,padding:"28px 24px",textAlign:"center" }}>
        <div style={{ fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:600,color:"#fff",marginBottom:6 }}>HELO</div>
        <p style={{ fontSize:13,color:"#5F5E5A" }}>AI communication platform · Made in India 🇮🇳</p>
      </footer>
    </div>
  );
}

// ── Shared form chrome ────────────────────────────────────────────────────────
function ProgressHeader({ step }) {
  const pct = ((step + 1) / STEPS.length) * 100;
  return (
    <div style={{ borderBottom:`1px solid ${C.borderL}`,padding:"14px 24px",background:C.cream,position:"sticky",top:0,zIndex:50 }}>
      <div style={{ maxWidth:640,margin:"0 auto" }}>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10 }}>
          <div style={{ display:"flex",alignItems:"center",gap:8 }}>
            <div style={{ width:24,height:24,background:C.green,borderRadius:5,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <span style={{ color:"#fff",fontSize:11,fontWeight:700,fontFamily:"'Playfair Display',serif" }}>H</span>
            </div>
            <span style={{ fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:600,color:C.ink }}>HELO</span>
          </div>
          <div style={{ display:"flex",gap:6,alignItems:"center" }}>
            {STEPS.map((s,i)=>(
              <div key={s.id} style={{ display:"flex",alignItems:"center",gap:6 }}>
                <span style={{ fontSize:12,color:i<=step?C.green:C.muted,fontWeight:i===step?500:400,transition:"color .3s" }}>{s.label}</span>
                {i<STEPS.length-1 && <span style={{ color:C.borderL,fontSize:10 }}>›</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width:`${pct}%` }}/></div>
      </div>
    </div>
  );
}

function StepWrap({ title, subtitle, children }) {
  return (
    <div className="slide-in" style={{ maxWidth:580,margin:"0 auto",padding:"44px 24px 60px" }}>
      <div style={{ marginBottom:28 }}>
        <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:600,color:C.ink,letterSpacing:"-.02em",marginBottom:6 }}>{title}</h2>
        {subtitle && <p style={{ fontSize:14,color:C.muted,lineHeight:1.6 }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function NavBtns({ step, onBack, onNext, nextLabel="Continue", canNext=true }) {
  return (
    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:32,paddingTop:22,borderTop:`1px solid ${C.borderL}` }}>
      {step > 0
        ? <button className="btn-outline" onClick={onBack} style={{ display:"flex",alignItems:"center",gap:6 }}><ArrowIcon left/>Back</button>
        : <div/>}
      <button className="btn-primary" onClick={onNext} disabled={!canNext} style={{ display:"flex",alignItems:"center",gap:6 }}>
        {nextLabel} <ArrowIcon/>
      </button>
    </div>
  );
}

// ── STEP 0 — About you ────────────────────────────────────────────────────────
function StepBasics({ data, set, onNext }) {
  const name  = useField(data.ownerName, "ownerName");
  const email = useField(data.email,     "email");
  const phone = useField(data.phone,     "phone");

  const submit = () => {
    const ok = [name, email, phone].map(f => f.validate()).every(Boolean);
    if (!ok) return;
    set({ ownerName: name.val, email: email.val, phone: phone.val });
    onNext();
  };

  return (
    <StepWrap title="Let's start with you" subtitle="Tell us who's behind this business.">
      <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
        <Field label="Your name" required error={name.err}>
          <TextOnlyInput
            className={`form-input${name.err?" error":""}`}
            placeholder="Riya Sharma"
            value={name.val}
            onChange={name.onChange}
            onBlur={name.validate}
          />
        </Field>
        <Field label="Email address" required error={email.err}>
          <input
            className={`form-input${email.err?" error":""}`}
            type="email" placeholder="riya@glowsalon.in"
            value={email.val} onChange={email.onChange} onBlur={email.validate}
          />
        </Field>
        <Field label="Your WhatsApp / phone" required error={phone.err}
          hint="We'll notify you here when customers need your help.">
          <PhoneInput
            className={`form-input${phone.err?" error":""}`}
            placeholder="+91 98765 43210"
            value={phone.val} onChange={phone.onChange} onBlur={phone.validate}
          />
        </Field>
      </div>
      <NavBtns step={0} onNext={submit} canNext />
    </StepWrap>
  );
}

// ── STEP 1 — Your business ────────────────────────────────────────────────────
function StepBusiness({ data, set, onBack, onNext }) {
  const bizName  = useField(data.bizName,  "bizName");
  const city     = useField(data.city,     "city");
  const state    = useField(data.state,    "state");
  const [vertical, setVertical] = useState(data.vertical || "");
  const [vertErr,  setVertErr]  = useState("");
  const [hours, setHours]       = useState(data.hours || "");
  const [langs, setLangs]       = useState(data.languages || ["Hindi","Hinglish (mix)"]);

  const toggleLang = (l) => setLangs(prev =>
    prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]
  );

  const submit = () => {
    const n = bizName.validate();
    const c = city.validate();
    const s = state.validate();
    let vOk = true;
    if (!vertical) { setVertErr("Please select a business type"); vOk = false; }
    else setVertErr("");
    if (n && c && s !== false && vOk) {
      set({ bizName: bizName.val, vertical, city: city.val, state: state.val, hours, languages: langs });
      onNext();
    }
  };

  return (
    <StepWrap title="Your business" subtitle="Help us understand what kind of business HELO will power.">
      <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
        <Field label="Business name" required error={bizName.err}>
          <input className={`form-input${bizName.err?" error":""}`} placeholder="Glow Salon"
            value={bizName.val} onChange={bizName.onChange} onBlur={bizName.validate}/>
        </Field>

        <Field label="Business type" required error={vertErr}>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7,marginTop:2 }}>
            {VERTICALS.map(v=>(
              <div key={v} className={`check-item${vertical===v?" checked":""}`} onClick={()=>{setVertical(v);setVertErr("");}}>
                <div className="check-box">{vertical===v&&<CheckIcon/>}</div>
                <span style={{ fontSize:12 }}>{v}</span>
              </div>
            ))}
          </div>
        </Field>

        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14 }}>
          <Field label="City" required error={city.err}>
            <TextOnlyInput className={`form-input${city.err?" error":""}`} placeholder="Meerut"
              value={city.val} onChange={city.onChange} onBlur={city.validate}/>
          </Field>
          <Field label="State" error={state.err}>
            <TextOnlyInput className={`form-input${state.err?" error":""}`} placeholder="Uttar Pradesh"
              value={state.val} onChange={state.onChange} onBlur={state.validate}/>
          </Field>
        </div>

        <Field label="Business hours" hint='e.g. "Mon–Sat 10am–8pm, Sun closed"'>
          <input className="form-input" placeholder="Mon–Sat 10am–8pm"
            value={hours} onChange={e=>setHours(e.target.value)}/>
        </Field>

        <div>
          <label className="form-label">Customer languages</label>
          <div style={{ display:"flex",flexWrap:"wrap",gap:7 }}>
            {ALL_LANGUAGES.map(l=>(
              <span key={l} className={`lang-chip${langs.includes(l)?" active":""}`} onClick={()=>toggleLang(l)}>{l}</span>
            ))}
          </div>
          {langs.length === 0 && <div className="form-err" style={{ marginTop:6 }}><ErrIcon/>Pick at least one language</div>}
        </div>
      </div>
      <NavBtns step={1} onBack={onBack} onNext={submit} canNext />
    </StepWrap>
  );
}

// ── STEP 2 — Services ─────────────────────────────────────────────────────────
function StepServices({ data, set, onBack, onNext }) {
  const [items, setItems] = useState(
    data.services?.length ? data.services : [{ name:"", price:"", note:"" }]
  );
  const [priceErrs, setPriceErrs] = useState({});
  const [tone, setTone] = useState(data.tone || "Friendly & warm");
  const [rules, setRules] = useState(data.rules || "");

  const updateItem = (i, field, val) => {
    setItems(prev => prev.map((it, idx) => idx===i ? {...it, [field]:val} : it));
    if (field === "price") {
      const e = validators.price(val);
      setPriceErrs(prev => ({...prev, [i]: e}));
    }
  };
  const addItem    = () => setItems(prev => [...prev, {name:"",price:"",note:""}]);
  const removeItem = i  => setItems(prev => prev.filter((_,idx)=>idx!==i));

  const submit = () => {
    const hasErr = Object.values(priceErrs).some(Boolean);
    if (hasErr) return;
    const filled = items.filter(i => i.name.trim());
    if (!filled.length) return;
    set({ services: items, tone, rules });
    onNext();
  };

  const anyFilled = items.some(i=>i.name.trim());
  const noPriceErr = !Object.values(priceErrs).some(Boolean);

  return (
    <StepWrap title="Services & pricing" subtitle="List what you offer. This becomes your AI's knowledge base.">
      <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
        {/* Header row */}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 120px 36px",gap:8 }}>
          <span style={{ fontSize:12,color:C.muted,paddingLeft:2 }}>Service / item name</span>
          <span style={{ fontSize:12,color:C.muted,paddingLeft:2 }}>Price (₹)</span>
          <span/>
        </div>
        {items.map((item,i)=>(
          <div key={i}>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 120px 36px",gap:8,alignItems:"start" }}>
              <input className="form-input" placeholder={`e.g. Hair Cut`}
                value={item.name} onChange={e=>updateItem(i,"name",e.target.value)}/>
              <PriceInput className={`form-input${priceErrs[i]?" error":""}`}
                placeholder="200" value={item.price} onChange={e=>updateItem(i,"price",e.target.value)}/>
              <button onClick={()=>removeItem(i)} style={{ height:44,background:"none",border:`1.5px solid ${C.borderL}`,borderRadius:8,cursor:"pointer",color:C.muted,fontSize:17,transition:"all .2s",display:"flex",alignItems:"center",justifyContent:"center" }}
                onMouseEnter={e=>{e.currentTarget.style.color=C.danger;e.currentTarget.style.borderColor=C.danger;}}
                onMouseLeave={e=>{e.currentTarget.style.color=C.muted;e.currentTarget.style.borderColor=C.borderL;}}>×</button>
            </div>
            {priceErrs[i] && <div className="form-err" style={{ marginTop:3 }}><ErrIcon/>{priceErrs[i]}</div>}
          </div>
        ))}
      </div>

      <button onClick={addItem} style={{ marginTop:10,background:"none",border:`1.5px dashed ${C.borderL}`,borderRadius:8,padding:"10px 16px",width:"100%",cursor:"pointer",color:C.muted,fontSize:14,transition:"all .2s" }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor=C.green;e.currentTarget.style.color=C.green;}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor=C.borderL;e.currentTarget.style.color=C.muted;}}>
        + Add another item
      </button>

      <div style={{ marginTop:22 }}>
        <label className="form-label">Any special rules for your AI?</label>
        <textarea className="form-textarea" rows={3}
          placeholder="e.g. Don't offer discounts without asking me. Always ask for customer's name."
          value={rules} onChange={e=>setRules(e.target.value)}/>
        <p className="form-hint">Optional — update anytime from your dashboard.</p>
      </div>

      <div style={{ marginTop:20 }}>
        <label className="form-label">Tone of your AI</label>
        <div style={{ display:"flex",gap:10 }}>
          {["Friendly & warm","Professional","Casual & fun"].map(t=>(
            <div key={t} className={`radio-card${tone===t?" selected":""}`}
              style={{ flex:1,flexDirection:"column",gap:8,alignItems:"flex-start" }}
              onClick={()=>setTone(t)}>
              <div className="radio-dot"/>
              <span style={{ fontSize:13,fontWeight:500 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <NavBtns step={2} onBack={onBack} onNext={submit} canNext={anyFilled && noPriceErr}/>
    </StepWrap>
  );
}

// ── STEP 3 — WhatsApp ─────────────────────────────────────────────────────────
function StepWhatsApp({ data, set, onBack, onNext }) {
  const waNum = useField(data.waNumber || "", "waNumber");
  const [extra, setExtra] = useState(data.extraInstructions || "");

  const submit = () => {
    if (!waNum.validate()) return;
    set({ waNumber: waNum.val, waOption:"own", extraInstructions: extra });
    onNext();
  };

  return (
    <StepWrap title="Connect WhatsApp" subtitle="Share your existing WhatsApp Business number. Your customers will message this number and HELO's AI will reply on your behalf.">
      <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
        <Field label="Your WhatsApp Business number" required error={waNum.err}
          hint="Must be a WhatsApp Business account number, not a personal number.">
          <PhoneInput
            className={`form-input${waNum.err?" error":""}`}
            placeholder="+91 98765 43210"
            value={waNum.val} onChange={waNum.onChange} onBlur={waNum.validate}
          />
        </Field>

        <div style={{ background:C.accentL,border:`1px solid #EAD49A`,borderRadius:10,padding:"16px 18px" }}>
          <div style={{ fontSize:13,fontWeight:500,color:"#6B4F0A",marginBottom:8 }}>📋 Before you continue</div>
          <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
            {[
              "This must be a WhatsApp Business account (not personal WhatsApp)",
              "After you submit, we'll send a verification code to this number",
              "The whole linking process takes about 2 minutes",
            ].map((s,i)=>(
              <div key={i} style={{ display:"flex",gap:8,alignItems:"flex-start",fontSize:13,color:"#7A5C10",lineHeight:1.5 }}>
                <span style={{ marginTop:1,flexShrink:0 }}>·</span>{s}
              </div>
            ))}
          </div>
        </div>

        <Field label="Anything else your AI should know?">
          <textarea className="form-textarea" rows={3}
            placeholder="e.g. We're closed on public holidays. Always greet with Namaste. Mention our loyalty card."
            value={extra} onChange={e=>setExtra(e.target.value)}/>
          <p className="form-hint">Optional — extra instructions on top of what you already told us.</p>
        </Field>
      </div>
      <NavBtns step={3} onBack={onBack} onNext={submit} canNext/>
    </StepWrap>
  );
}

// ── STEP 4 — Review + Success ──────────────────────────────────────────────────
function StepReview({ data, onBack, onSubmit, submitted }) {
  if (submitted) return (
    <div style={{ maxWidth:520,margin:"0 auto",padding:"80px 24px",textAlign:"center" }}>
      <div style={{ width:72,height:72,borderRadius:"50%",background:C.greenL,border:`2px solid ${C.green}`,margin:"0 auto 28px",display:"flex",alignItems:"center",justifyContent:"center",animation:"checkPop .5s ease both" }}>
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <path d="M5 16L11 22L25 8" stroke={C.green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <h2 style={{ fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:600,color:C.ink,marginBottom:10 }}>You're all set!</h2>
      <p style={{ fontSize:15,color:C.muted,lineHeight:1.7,marginBottom:28 }}>
        <strong style={{ color:C.ink }}>{data.bizName}</strong> has been onboarded to HELO.<br/>
        We're activating your AI agent now.
      </p>
      <div style={{ background:C.sand,border:`1px solid ${C.borderL}`,borderRadius:14,padding:"22px",textAlign:"left",marginBottom:24 }}>
        <div style={{ fontSize:12,fontWeight:500,color:C.muted,marginBottom:12,letterSpacing:".05em",textTransform:"uppercase" }}>What happens next</div>
        {[
          "Check WhatsApp — we'll send a verification code to "+data.waNumber+" to link it to HELO",
          "Your AI goes live as soon as the number is verified",
          "Test it — message your business number and say hi",
          "Share the number with your customers",
        ].map((s,i)=>(
          <div key={i} style={{ display:"flex",gap:10,alignItems:"flex-start",marginBottom:i<3?10:0 }}>
            <div style={{ width:20,height:20,borderRadius:"50%",background:C.green,color:"#fff",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1 }}>{i+1}</div>
            <p style={{ fontSize:13,lineHeight:1.55,color:C.ink }}>{s}</p>
          </div>
        ))}
      </div>
      <p style={{ fontSize:13,color:C.muted }}>Questions? WhatsApp us → <strong style={{ color:C.green }}>+91 XXXXX XXXXX</strong></p>
    </div>
  );

  const rows = [
    ["Owner",    data.ownerName,  data.email],
    ["Phone",    data.phone,      ""],
    ["Business", data.bizName,    `${data.vertical} · ${data.city}${data.state?", "+data.state:""}`],
    ["Hours",    data.hours||"—", ""],
    ["Languages",(data.languages||[]).join(", ")||"—",""],
    ["Services", `${(data.services||[]).filter(s=>s.name).length} service(s) added`,""],
    ["Tone",     data.tone||"—",  ""],
    ["WhatsApp", data.waNumber,   ""],
  ];

  return (
    <StepWrap title="Review & go live" subtitle="Everything look right? Hit submit and your AI goes live.">
      <div style={{ border:`1px solid ${C.borderL}`,borderRadius:12,overflow:"hidden",marginBottom:20 }}>
        {rows.map(([label,val,sub],i)=>(
          <div key={i} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 16px",background:i%2===0?"#fff":C.sand,borderBottom:i<rows.length-1?`1px solid ${C.borderL}`:"none" }}>
            <span style={{ fontSize:13,color:C.muted,fontWeight:500,minWidth:90 }}>{label}</span>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:13,color:C.ink,fontWeight:500 }}>{val}</div>
              {sub&&<div style={{ fontSize:12,color:C.muted }}>{sub}</div>}
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:C.greenL,border:`1px solid #9FD4B5`,borderRadius:10,padding:"13px 16px",marginBottom:4 }}>
        <p style={{ fontSize:13,color:C.green,lineHeight:1.6 }}>
          By submitting, your data is saved securely and your HELO AI agent is activated. You can edit everything from your dashboard at any time.
        </p>
      </div>
      <NavBtns step={4} onBack={onBack} onNext={onSubmit} nextLabel="Go live →" canNext/>
    </StepWrap>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [view,      setView]      = useState("landing");
  const [step,      setStep]      = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData,  setFormData]  = useState({
    ownerName:"", email:"", phone:"",
    bizName:"", vertical:"", city:"", state:"", hours:"",
    languages:["Hindi","Hinglish (mix)"],
    services:[{name:"",price:""}],
    rules:"", tone:"Friendly & warm",
    waNumber:"", waOption:"own", extraInstructions:"",
  });

  const set  = patch => setFormData(prev => ({...prev, ...patch}));
  const next = () => setStep(s => Math.min(s+1, STEPS.length-1));
  const back = () => setStep(s => Math.max(s-1, 0));

  const submit = async () => {
    await fetch("https://reformist-sinner-smoky.ngrok-free.dev/webhook/http://localhost:5678/webhook/buisness-info", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        owner_name:         formData.ownerName,
        email:              formData.email,
        owner_phone:        formData.phone,
        business_name:      formData.bizName,
        business_type:      formData.vertical,
        city:               formData.city,
        state:              formData.state,
        hours:              formData.hours,
        languages:          formData.languages.join(", "),
        services:           formData.services.filter(s => s.name).map(s => `${s.name} ₹${s.price}`).join(" | "),
        rules:              formData.rules,
        tone:               formData.tone,
        wa_number:          formData.waNumber,
        extra_instructions: formData.extraInstructions,
        submitted_at:       new Date().toISOString(),
        business_id:        formData.bizName.toLowerCase().replace(/\s+/g, "_") + "_" + Date.now(),
        status:             "pending_wa_setup",
      }),
    });
    setSubmitted(true);
  };

  if (view === "landing") return (
    <><style>{css}</style><LandingPage onStart={()=>{setView("onboard");setStep(0);}}/></>
  );

  return (
    <><style>{css}</style>
    <div style={{ minHeight:"100vh",background:C.cream }}>
      {!submitted && <ProgressHeader step={step}/>}
      {step===0 && !submitted && <StepBasics   data={formData} set={set} onNext={next}/>}
      {step===1 && !submitted && <StepBusiness data={formData} set={set} onBack={back} onNext={next}/>}
      {step===2 && !submitted && <StepServices data={formData} set={set} onBack={back} onNext={next}/>}
      {step===3 && !submitted && <StepWhatsApp data={formData} set={set} onBack={back} onNext={next}/>}
      {(step===4||submitted)  && <StepReview  data={formData} onBack={back} onSubmit={submit} submitted={submitted}/>}
    </div></>
  );
}
