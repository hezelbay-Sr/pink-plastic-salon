"use client";
import { useState, useRef } from "react";

const CATEGORIES = [
  { id: "hair", name: "Hair Care",  icon: "scissors", tagline: "Cuts, color, treatments & extensions" },
  { id: "skin", name: "Skin Care",  icon: "sparkle",  tagline: "Facials, peels & rejuvenation" },
  { id: "nail", name: "Nail Care",  icon: "nail",     tagline: "Manicure, pedicure & nail art" },
  { id: "tan",  name: "Tanning Bed", icon: "sun",     tagline: "Glow & bronze sessions" },
];

const SERVICES = {
  hair: [
    { id:"h1", name:"Creative Hair Cut", price:180, dur:"45 min" },
    { id:"h2", name:"Hair Trim", price:95, dur:"20 min" },
    { id:"h3", name:"Fringe Cut", price:50, dur:"15 min" },
    { id:"h4", name:"Blow Dry — Short", price:110, dur:"30 min" },
    { id:"h5", name:"Blow Dry — Medium", price:135, dur:"40 min" },
    { id:"h6", name:"Hair Coloring — Short", price:310, dur:"60 min" },
    { id:"h7", name:"Hair Coloring — Long", price:540, dur:"90 min" },
    { id:"h8", name:"Highlights — Half Head", price:420, dur:"90 min" },
    { id:"h9", name:"Keratin Treatment — Short", price:1500, dur:"120 min" },
    { id:"h10", name:"Nashi Argan Treatment", price:185, dur:"45 min" },
    { id:"h11", name:"K18 Treatment", price:80, dur:"30 min" },
    { id:"h12", name:"Hair Wash", price:85, dur:"15 min" },
  ],
  skin: [
    { id:"s1", name:"Signature Facial", price:280, dur:"60 min" },
    { id:"s2", name:"Hydrating Facial", price:320, dur:"75 min" },
    { id:"s3", name:"Deep Cleanse", price:220, dur:"45 min" },
    { id:"s4", name:"Anti-Aging Treatment", price:450, dur:"90 min" },
    { id:"s5", name:"Brightening Peel", price:380, dur:"60 min" },
    { id:"s6", name:"Express Glow", price:160, dur:"30 min" },
  ],
  nail: [
    { id:"n1", name:"Classic Manicure", price:80, dur:"30 min" },
    { id:"n2", name:"Gel Manicure", price:130, dur:"45 min" },
    { id:"n3", name:"Classic Pedicure", price:110, dur:"45 min" },
    { id:"n4", name:"Spa Pedicure", price:180, dur:"60 min" },
    { id:"n5", name:"Nail Art (per nail)", price:25, dur:"10 min" },
    { id:"n6", name:"Gel Removal", price:50, dur:"20 min" },
  ],
  tan: [
    { id:"t1", name:"Single Session (10 min)", price:90, dur:"10 min" },
    { id:"t2", name:"Express Glow (15 min)", price:120, dur:"15 min" },
    { id:"t3", name:"Deep Bronze (20 min)", price:150, dur:"20 min" },
  ],
};

const PACKAGES = [
  { id:"p1", name:"Soothing Experience", desc:"Hair wash + scalp massage + blow dry", price:240, save:55 },
  { id:"p2", name:"Lush Experience", desc:"Quick cut + treatment + style", price:320, save:70 },
  { id:"p3", name:"Luminous Experience", desc:"Facial + brightening + glow finish", price:480, save:120 },
];

const BRANCHES = [
  { id:"b1", name:"Dubai Marina", area:"The Point Tower" },
  { id:"b2", name:"Second Branch", area:"Uptown" },
];

const STYLISTS = [
  { id:"any", name:"No Preference", role:"First available specialist", initials:"★" },
  { id:"st1", name:"Layla H.", role:"Senior Hair Stylist", initials:"LH" },
  { id:"st2", name:"Mariam A.", role:"Color Specialist", initials:"MA" },
  { id:"st3", name:"Sara K.", role:"Nail Artist", initials:"SK" },
  { id:"st4", name:"Noor F.", role:"Skin Therapist", initials:"NF" },
];

const TIMES = ["10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","1:00 PM","2:00 PM","2:30 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM"];
const DAYS = ["Tue","Wed","Thu","Fri","Sat","Sun"];
const DATES = [17,18,19,20,21,22];
const STEPS = ["Category","Service","Branch","Stylist","Date & Time","Details","Confirm"];

function CatIcon({ type, size=34 }) {
  const s = { fill:"none", stroke:"#fff", strokeWidth:1.8, strokeLinecap:"round", strokeLinejoin:"round" };
  const g = {
    scissors: <g><circle cx="14" cy="16" r="5" {...s}/><circle cx="14" cy="32" r="5" {...s}/><line x1="18" y1="19" x2="38" y2="28" {...s}/><line x1="18" y1="29" x2="38" y2="20" {...s}/><circle cx="38" cy="24" r="2" fill="#fff" stroke="none"/></g>,
    sparkle: <g><path d="M24 8 L27 19 L38 22 L27 25 L24 36 L21 25 L10 22 L21 19 Z" {...s}/><circle cx="38" cy="11" r="1.6" fill="#fff" stroke="none"/><circle cx="11" cy="35" r="1.6" fill="#fff" stroke="none"/></g>,
    nail: <g><rect x="18" y="10" width="12" height="28" rx="6" {...s}/><path d="M18 18 Q24 14 30 18" {...s}/><ellipse cx="24" cy="14" rx="5" ry="3" fill="#fff" stroke="none" opacity=".5"/></g>,
    sun: <g><circle cx="24" cy="24" r="8" {...s}/><line x1="24" y1="6" x2="24" y2="11" {...s}/><line x1="24" y1="37" x2="24" y2="42" {...s}/><line x1="6" y1="24" x2="11" y2="24" {...s}/><line x1="37" y1="24" x2="42" y2="24" {...s}/><line x1="11" y1="11" x2="14" y2="14" {...s}/><line x1="34" y1="34" x2="37" y2="37" {...s}/><line x1="37" y1="11" x2="34" y2="14" {...s}/><line x1="14" y1="34" x2="11" y2="37" {...s}/></g>,
  };
  return <svg viewBox="0 0 48 48" width={size} height={size}>{g[type]||g.scissors}</svg>;
}

function Confetti() {
  const cols = ["#FF4DA6","#FF8AC7","#FFC1E0","#FFD6EC","#E91E8C","#fff"];
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:400,overflow:"hidden"}}>
      {Array.from({length:90}).map((_,i)=>{
        const sz=5+Math.random()*8, circle=i%3===0;
        return <div key={i} style={{position:"absolute",top:"-20px",left:`${Math.random()*100}%`,width:`${sz}px`,height:circle?`${sz}px`:`${sz*0.45}px`,background:cols[i%cols.length],borderRadius:circle?"50%":"2px",animation:`fall ${2+Math.random()*2}s ease-in ${Math.random()*0.6}s forwards`}}/>;
      })}
    </div>
  );
}

function FadeUp({ children, delay=0 }) {
  return <div style={{animation:`fadeUp .4s cubic-bezier(.22,.68,0,1.2) ${delay}ms both`}}>{children}</div>;
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html{scroll-behavior:smooth;}
  body{background:#FFF5FA;color:#3A1228;font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}
  @keyframes drift{0%{transform:translate(0,0) scale(1);}33%{transform:translate(5%,-4%) scale(1.1);}66%{transform:translate(-4%,5%) scale(.95);}100%{transform:translate(0,0) scale(1);}}
  @keyframes drift2{0%{transform:translate(0,0);}50%{transform:translate(-5%,4%);}100%{transform:translate(0,0);}}
  @keyframes rise{0%{transform:translateY(0) rotate(0deg);opacity:0;}15%{opacity:.6;}85%{opacity:.6;}100%{transform:translateY(-100vh) rotate(360deg);opacity:0;}}
  @keyframes fall{0%{transform:translateY(-20px) rotate(0);opacity:1;}100%{transform:translateY(110vh) rotate(720deg);opacity:0;}}
  @keyframes pop{0%{transform:scale(0);opacity:0;}65%{transform:scale(1.2);}100%{transform:scale(1);opacity:1;}}

  .bg{position:fixed;inset:0;z-index:0;overflow:hidden;background:linear-gradient(165deg,#FFF5FA 0%,#FFE8F3 50%,#FFF5FA 100%);}
  .blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:.5;}
  .bl1{width:540px;height:540px;top:-160px;left:-120px;background:radial-gradient(circle,#FF8AC766,transparent 70%);animation:drift 19s ease-in-out infinite;}
  .bl2{width:460px;height:460px;bottom:-140px;right:-110px;background:radial-gradient(circle,#FFB3D966,transparent 70%);animation:drift2 23s ease-in-out infinite;}
  .bl3{width:380px;height:380px;top:38%;left:52%;background:radial-gradient(circle,#FFD6EC55,transparent 70%);animation:drift 27s ease-in-out infinite 2s;}
  .heart{position:absolute;color:#FF8AC7;font-size:14px;bottom:-20px;animation:rise linear infinite;}

  .page{position:relative;z-index:1;}

  .nav{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid #FFD6EC;position:sticky;top:0;background:rgba(255,245,250,.9);backdrop-filter:blur(20px);z-index:200;}
  .logo-main{font-family:'Playfair Display',serif;font-size:21px;font-weight:700;letter-spacing:2px;color:#E91E8C;cursor:pointer;}
  .logo-sub{font-size:9px;letter-spacing:4px;color:#C77BA5;text-transform:uppercase;margin-top:1px;}
  .btn-pink{background:linear-gradient(135deg,#FF4DA6,#E91E8C);color:#fff;border:none;padding:11px 24px;font-size:11px;font-weight:600;letter-spacing:1px;text-transform:uppercase;cursor:pointer;font-family:'Inter',sans-serif;transition:all .2s;border-radius:24px;box-shadow:0 4px 14px #FF4DA640;}
  .btn-pink:hover{transform:translateY(-1px);box-shadow:0 6px 20px #FF4DA660;}
  .btn-pink:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}
  .btn-soft{background:#fff;color:#E91E8C;border:1px solid #FFD0E6;padding:11px 22px;font-size:11px;letter-spacing:1px;text-transform:uppercase;cursor:pointer;font-family:'Inter',sans-serif;transition:all .2s;border-radius:24px;}
  .btn-soft:hover{border-color:#FF4DA6;box-shadow:0 3px 12px #FF4DA625;}

  .hero{padding:72px 32px 60px;border-bottom:1px solid #FFD6EC;display:grid;grid-template-columns:1fr auto;gap:40px;align-items:end;}
  .hero-eye{font-size:10px;letter-spacing:5px;color:#FF4DA6;text-transform:uppercase;margin-bottom:16px;}
  .hero-title{font-family:'Playfair Display',serif;font-size:clamp(42px,6vw,70px);font-weight:700;line-height:1.02;color:#3A1228;}
  .hero-title em{color:#E91E8C;font-style:italic;}
  .hero-body{margin-top:16px;font-size:14px;color:#9A6B85;line-height:1.9;font-weight:300;max-width:380px;}
  .hero-stats{display:flex;gap:40px;margin-top:34px;}
  .stat-n{font-family:'Playfair Display',serif;font-size:34px;font-weight:600;color:#E91E8C;}
  .stat-l{font-size:9px;letter-spacing:3px;color:#C77BA5;text-transform:uppercase;margin-top:3px;}
  .hero-cta{display:flex;gap:10px;margin-top:34px;}
  .badge-stars{color:#FF4DA6;font-size:15px;letter-spacing:2px;}
  .badge-text{font-size:11px;color:#C77BA5;margin-top:4px;}

  .sec{padding:52px 32px;border-bottom:1px solid #FFD6EC;}
  .sec-eye{font-size:9px;letter-spacing:5px;color:#FF4DA6;text-transform:uppercase;margin-bottom:8px;}
  .sec-title{font-family:'Playfair Display',serif;font-size:clamp(24px,3vw,36px);font-weight:600;color:#3A1228;margin-bottom:8px;}
  .sec-desc{font-size:13px;color:#9A6B85;margin-bottom:26px;}

  .cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;}
  .cat-card{background:linear-gradient(145deg,#FF4DA6,#E91E8C);border-radius:20px;padding:26px 22px;cursor:pointer;transition:all .25s;box-shadow:0 6px 20px #FF4DA630;position:relative;overflow:hidden;}
  .cat-card::after{content:'';position:absolute;top:-50%;left:-60%;width:60%;height:200%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.25),transparent);transform:rotate(20deg);transition:left .5s;}
  .cat-card:hover::after{left:120%;}
  .cat-card:hover{transform:translateY(-4px);box-shadow:0 12px 30px #FF4DA650;}
  .cat-icon{width:54px;height:54px;border-radius:14px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;margin-bottom:16px;}
  .cat-name{font-family:'Playfair Display',serif;font-size:22px;font-weight:600;color:#fff;}
  .cat-tag{font-size:11px;color:rgba(255,255,255,.85);margin-top:6px;line-height:1.5;}
  .cat-arrow{margin-top:14px;font-size:11px;color:#fff;letter-spacing:2px;text-transform:uppercase;opacity:.9;}

  .srv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;}
  .srv-card{background:#fff;border:1px solid #FFE0EF;border-radius:14px;padding:16px 18px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;transition:all .2s;box-shadow:0 2px 8px #FF4DA612;}
  .srv-card:hover{transform:translateY(-2px);border-color:#FF8AC7;box-shadow:0 8px 22px #FF4DA620;}
  .srv-card.sel{border-color:#E91E8C;box-shadow:0 0 0 2px #FF4DA633;background:#FFF0F8;}
  .srv-left{min-width:0;}
  .srv-name{font-size:14px;font-weight:500;color:#3A1228;line-height:1.3;}
  .srv-dur{font-size:11px;color:#C77BA5;margin-top:3px;}
  .srv-price{font-family:'Playfair Display',serif;font-size:18px;font-weight:600;color:#E91E8C;white-space:nowrap;}

  .pkg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;}
  .pkg-card{background:linear-gradient(145deg,#fff,#FFF0F8);border:1px solid #FFD0E6;border-radius:18px;padding:22px;position:relative;overflow:hidden;}
  .pkg-badge{position:absolute;top:14px;right:-28px;background:#E91E8C;color:#fff;font-size:9px;letter-spacing:1px;padding:4px 32px;transform:rotate(45deg);text-transform:uppercase;}
  .pkg-name{font-family:'Playfair Display',serif;font-size:19px;font-weight:600;color:#3A1228;}
  .pkg-desc{font-size:12px;color:#9A6B85;margin-top:6px;line-height:1.6;min-height:38px;}
  .pkg-price-row{display:flex;align-items:baseline;gap:8px;margin-top:14px;}
  .pkg-price{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:#E91E8C;}
  .pkg-save{font-size:11px;color:#4CAF50;font-weight:600;}

  .step-bar{display:flex;align-items:center;margin-bottom:40px;overflow-x:auto;padding-bottom:2px;}
  .step-item{display:flex;align-items:center;gap:6px;flex-shrink:0;}
  .step-circ{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;border:1.5px solid #FFD0E6;color:#D9A5C5;background:#fff;flex-shrink:0;transition:all .3s;}
  .step-circ.active{border-color:#E91E8C;color:#E91E8C;background:#FFF0F8;}
  .step-circ.done{border-color:#E91E8C;color:#fff;background:linear-gradient(135deg,#FF4DA6,#E91E8C);}
  .step-txt{font-size:9px;letter-spacing:1px;color:#D9A5C5;text-transform:uppercase;white-space:nowrap;transition:color .3s;}
  .step-txt.active{color:#E91E8C;}
  .step-ln{flex:1;height:1px;background:#FFD6EC;min-width:10px;transition:background .3s;}
  .step-ln.done{background:#FF8AC7;}

  .opt-grid{display:flex;gap:12px;flex-wrap:wrap;}
  .branch-card{flex:1;min-width:200px;background:#fff;border:1px solid #FFE0EF;border-radius:16px;padding:20px 22px;cursor:pointer;transition:all .2s;box-shadow:0 2px 8px #FF4DA612;}
  .branch-card:hover{transform:translateY(-2px);border-color:#FF8AC7;box-shadow:0 8px 22px #FF4DA620;}
  .branch-card.sel{border-color:#E91E8C;box-shadow:0 0 0 2px #FF4DA633;background:#FFF0F8;}
  .branch-name{font-family:'Playfair Display',serif;font-size:18px;font-weight:600;color:#3A1228;}
  .branch-area{font-size:12px;color:#9A6B85;margin-top:4px;}

  .sty-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;}
  .sty-card{background:#fff;border:1px solid #FFE0EF;border-radius:16px;padding:20px 14px 18px;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;transition:all .2s;box-shadow:0 2px 8px #FF4DA612;}
  .sty-card:hover{transform:translateY(-3px);border-color:#FF8AC7;box-shadow:0 8px 22px #FF4DA620;}
  .sty-card.sel{border-color:#E91E8C;box-shadow:0 0 0 2px #FF4DA633;background:#FFF0F8;}
  .sty-av{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#FF8AC7,#E91E8C);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:18px;font-weight:600;color:#fff;margin-bottom:10px;}
  .sty-card.any .sty-av{background:linear-gradient(135deg,#FFD6EC,#FF8AC7);font-size:22px;}
  .sty-name{font-family:'Playfair Display',serif;font-size:15px;font-weight:600;color:#3A1228;}
  .sty-role{font-size:10px;color:#9A6B85;margin-top:4px;line-height:1.4;}

  .cal-month{font-size:9px;letter-spacing:4px;color:#FF4DA6;text-transform:uppercase;margin-bottom:10px;}
  .cal-days{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:20px;}
  .cal-day{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 13px;background:#fff;border:1px solid #FFE0EF;cursor:pointer;min-width:52px;border-radius:14px;transition:all .2s;}
  .cal-day:hover{border-color:#FF8AC7;}
  .cal-day.sel{background:linear-gradient(135deg,#FF4DA6,#E91E8C);border-color:#E91E8C;box-shadow:0 4px 14px #FF4DA640;}
  .cal-day.sel .cal-dn,.cal-day.sel .cal-dd{color:#fff;}
  .cal-dn{font-size:9px;letter-spacing:2px;color:#C77BA5;text-transform:uppercase;}
  .cal-dd{font-family:'Playfair Display',serif;font-size:20px;font-weight:600;color:#3A1228;}
  .times-eye{font-size:9px;letter-spacing:4px;color:#FF4DA6;text-transform:uppercase;margin-bottom:10px;}
  .times-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:6px;}
  .t-btn{padding:9px 6px;background:#fff;border:1px solid #FFE0EF;color:#9A6B85;font-size:11px;cursor:pointer;text-align:center;font-family:'Inter',sans-serif;transition:all .2s;border-radius:10px;}
  .t-btn:hover{border-color:#FF8AC7;color:#E91E8C;}
  .t-btn.sel{background:linear-gradient(135deg,#FF4DA6,#E91E8C);color:#fff;border-color:#E91E8C;font-weight:600;box-shadow:0 3px 10px #FF4DA640;}

  .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .f-group{display:flex;flex-direction:column;gap:6px;}
  .f-group.full{grid-column:1/-1;}
  .f-label{font-size:9px;letter-spacing:3px;color:#FF4DA6;text-transform:uppercase;}
  .f-input{background:#fff;border:1px solid #FFE0EF;color:#3A1228;padding:12px 14px;font-size:13px;font-family:'Inter',sans-serif;outline:none;transition:all .2s;width:100%;border-radius:12px;}
  .f-input:focus{border-color:#FF4DA6;box-shadow:0 0 0 3px #FF4DA618;}
  .f-input::placeholder{color:#E0B8D0;}

  .sum-box{background:#fff;border:1px solid #FFE0EF;padding:24px;margin-bottom:20px;border-radius:18px;box-shadow:0 4px 18px #FF4DA615;}
  .sum-preview{display:flex;gap:14px;align-items:center;padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid #FFE8F3;}
  .sum-icon{width:52px;height:52px;background:linear-gradient(135deg,#FF4DA6,#E91E8C);border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .sum-svc-name{font-family:'Playfair Display',serif;font-size:18px;font-weight:600;color:#3A1228;}
  .sum-svc-meta{font-size:11px;color:#9A6B85;margin-top:2px;}
  .sum-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #FFF5FA;}
  .sum-k{font-size:10px;color:#C77BA5;letter-spacing:1px;}
  .sum-v{font-size:12px;color:#3A1228;font-weight:500;}
  .sum-total{display:flex;justify-content:space-between;padding-top:16px;margin-top:4px;}
  .sum-tl{font-size:10px;color:#FF4DA6;letter-spacing:3px;text-transform:uppercase;align-self:center;}
  .sum-tv{font-family:'Playfair Display',serif;font-size:28px;font-weight:700;color:#E91E8C;}

  .bk-wrap{max-width:840px;margin:0 auto;padding:48px 32px;}

  .suc-wrap{text-align:center;padding:80px 32px;max-width:440px;margin:0 auto;animation:fadeUp .5s ease both;}
  .suc-icon{width:74px;height:74px;background:linear-gradient(135deg,#FF4DA6,#E91E8C);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;font-size:32px;color:#fff;animation:pop .6s cubic-bezier(.22,1.4,.36,1) both;box-shadow:0 8px 28px #FF4DA650;}
  .suc-title{font-family:'Playfair Display',serif;font-size:42px;font-weight:700;color:#3A1228;margin-bottom:12px;}
  .suc-sub{font-size:13px;color:#9A6B85;line-height:1.9;margin-bottom:24px;}
  .suc-ref{font-size:10px;color:#E91E8C;letter-spacing:4px;text-transform:uppercase;margin-bottom:28px;padding:10px 22px;border:1px solid #FFD0E6;display:inline-block;border-radius:24px;background:#FFF0F8;}

  @media(max-width:640px){
    .nav{padding:12px 18px;}
    .hero{padding:48px 18px 40px;grid-template-columns:1fr;}
    .sec{padding:40px 18px;}
    .bk-wrap{padding:32px 18px;}
    .form-grid{grid-template-columns:1fr;}
    .srv-grid{grid-template-columns:1fr;}
  }
`;

export default function App() {
  const [view, setView] = useState("home");
  const [step, setStep] = useState(0);
  const [sel, setSel] = useState({ cat:null, service:null, stylist:null, branch:null, day:null, time:null });
  const [form, setForm] = useState({ name:"", phone:"", email:"", notes:"" });
  const [booked, setBooked] = useState(false);
  const topRef = useRef(null);

  const advance = (s) => setTimeout(()=>{ setStep(s); topRef.current?.scrollIntoView({behavior:"smooth"}); },150);

  const cat = CATEGORIES.find(c=>c.id===sel.cat);
  const svc = sel.cat ? SERVICES[sel.cat]?.find(s=>s.id===sel.service) : null;
  const stylist = STYLISTS.find(s=>s.id===sel.stylist);
  const branch = BRANCHES.find(b=>b.id===sel.branch);

  const start = () => {
    setSel({ cat:null, service:null, stylist:null, branch:null, day:null, time:null });
    setForm({ name:"", phone:"", email:"", notes:"" });
    setBooked(false); setStep(0); setView("booking");
    window.scrollTo({top:0,behavior:"smooth"});
  };

  return (
    <>
      <style>{css}</style>
      <div className="bg">
        <div className="blob bl1"/><div className="blob bl2"/><div className="blob bl3"/>
        {Array.from({length:12}).map((_,i)=>(
          <div key={i} className="heart" style={{left:`${(i*8+5)%100}%`,animationDuration:`${13+(i%5)*3}s`,animationDelay:`${(i%6)*2}s`,fontSize:`${10+(i%3)*4}px`}}>♥</div>
        ))}
      </div>

      <div className="page">
        <nav className="nav">
          <div onClick={()=>{setView("home");setBooked(false);}} style={{cursor:"pointer"}}>
            <div className="logo-main">Pink Plastic</div>
            <div className="logo-sub">Salon & Spa · Dubai</div>
          </div>
          <button className="btn-pink" onClick={start}>Book Now</button>
        </nav>

        {view==="home" && (<>
          <div className="hero">
            <div>
              <FadeUp delay={0}><div className="hero-eye">Dubai Marina · The Point Tower</div></FadeUp>
              <FadeUp delay={70}><h1 className="hero-title">Unleash<br/>Your <em>Beauty</em>.</h1></FadeUp>
              <FadeUp delay={130}><p className="hero-body">Hair, nails, skin & tanning — a full beauty destination in the heart of Dubai. Book your moment of self-care in under a minute.</p></FadeUp>
              <FadeUp delay={180}>
                <div className="hero-stats">
                  <div><div className="stat-n">4.8★</div><div className="stat-l">Rating</div></div>
                  <div><div className="stat-n">2</div><div className="stat-l">Branches</div></div>
                  <div><div className="stat-n">8K</div><div className="stat-l">Followers</div></div>
                </div>
              </FadeUp>
              <FadeUp delay={230}>
                <div className="hero-cta">
                  <button className="btn-pink" onClick={start}>Book Appointment</button>
                  <button className="btn-soft" onClick={()=>document.getElementById("cat-sec")?.scrollIntoView({behavior:"smooth"})}>View Services</button>
                </div>
              </FadeUp>
            </div>
            <FadeUp delay={100}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:5}}>
                <div className="badge-stars">★★★★★</div>
                <div className="badge-text">4.8 · 80 Google Reviews</div>
                <div className="badge-text">10am – 10pm · Tue–Sun</div>
              </div>
            </FadeUp>
          </div>

          <div className="sec" id="cat-sec">
            <div className="sec-eye">What We Offer</div>
            <div className="sec-title">Explore by Category</div>
            <div className="sec-desc">Tap a category to see services and prices.</div>
            <div className="cat-grid">
              {CATEGORIES.map((c,i)=>(
                <FadeUp key={c.id} delay={i*60}>
                  <div className="cat-card" onClick={()=>{setSel(p=>({...p,cat:c.id}));setView("booking");setStep(1);}}>
                    <div className="cat-icon"><CatIcon type={c.icon}/></div>
                    <div className="cat-name">{c.name}</div>
                    <div className="cat-tag">{c.tagline}</div>
                    <div className="cat-arrow">Tap to book →</div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          <div className="sec">
            <div className="sec-eye">Save More</div>
            <div className="sec-title">Signature Experiences</div>
            <div className="sec-desc">Curated packages at a special bundled price.</div>
            <div className="pkg-grid">
              {PACKAGES.map((p,i)=>(
                <FadeUp key={p.id} delay={i*70}>
                  <div className="pkg-card">
                    <div className="pkg-badge">Save {p.save}</div>
                    <div className="pkg-name">{p.name}</div>
                    <div className="pkg-desc">{p.desc}</div>
                    <div className="pkg-price-row">
                      <span className="pkg-price">AED {p.price}</span>
                      <span className="pkg-save">save AED {p.save}</span>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </>)}

        {view==="booking" && !booked && (
          <div className="bk-wrap" ref={topRef}>
            <div className="step-bar">
              {STEPS.map((s,i)=>(
                <div key={i} className="step-item" style={{flex:i<STEPS.length-1?1:0}}>
                  <div className={`step-circ ${i<step?"done":i===step?"active":""}`}>{i<step?"✓":i+1}</div>
                  <div className={`step-txt ${i===step?"active":""}`}>{s}</div>
                  {i<STEPS.length-1 && <div className={`step-ln ${i<step?"done":""}`}/>}
                </div>
              ))}
            </div>

            {step===0 && <FadeUp>
              <div className="sec-eye">Step 1</div>
              <div className="sec-title" style={{marginBottom:6}}>Choose a Category</div>
              <div className="sec-desc">What are you here for today?</div>
              <div className="cat-grid">
                {CATEGORIES.map((c,i)=>(
                  <FadeUp key={c.id} delay={i*50}>
                    <div className="cat-card" onClick={()=>{setSel(p=>({...p,cat:c.id,service:null}));advance(1);}}>
                      <div className="cat-icon"><CatIcon type={c.icon}/></div>
                      <div className="cat-name">{c.name}</div>
                      <div className="cat-tag">{c.tagline}</div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </FadeUp>}

            {step===1 && <FadeUp>
              <div className="sec-eye">Step 2 · {cat?.name}</div>
              <div className="sec-title" style={{marginBottom:6}}>Select Your Service</div>
              <div className="sec-desc">Prices shown upfront — no surprises.</div>
              <div className="srv-grid">
                {(SERVICES[sel.cat]||[]).map((s,i)=>(
                  <FadeUp key={s.id} delay={i*30}>
                    <div className={`srv-card ${sel.service===s.id?"sel":""}`} onClick={()=>{setSel(p=>({...p,service:s.id}));advance(2);}}>
                      <div className="srv-left">
                        <div className="srv-name">{s.name}</div>
                        <div className="srv-dur">{s.dur}</div>
                      </div>
                      <div className="srv-price">AED {s.price}</div>
                    </div>
                  </FadeUp>
                ))}
              </div>
              <div style={{marginTop:20}}>
                <button className="btn-soft" onClick={()=>setStep(0)}>← Change Category</button>
              </div>
            </FadeUp>}

            {step===2 && <FadeUp>
              <div className="sec-eye">Step 3</div>
              <div className="sec-title" style={{marginBottom:6}}>Choose Your Branch</div>
              <div className="sec-desc">Both locations, one easy booking.</div>
              <div className="opt-grid">
                {BRANCHES.map(b=>(
                  <div key={b.id} className={`branch-card ${sel.branch===b.id?"sel":""}`} onClick={()=>{setSel(p=>({...p,branch:b.id}));advance(3);}}>
                    <div className="branch-name">{b.name}</div>
                    <div className="branch-area">{b.area}</div>
                  </div>
                ))}
              </div>
            </FadeUp>}

            {step===3 && <FadeUp>
              <div className="sec-eye">Step 4</div>
              <div className="sec-title" style={{marginBottom:6}}>Choose Your Stylist</div>
              <div className="sec-desc">Have a favourite? Pick them — or let us assign the first available.</div>
              <div className="sty-grid">
                {STYLISTS.map((s,i)=>(
                  <FadeUp key={s.id} delay={i*40}>
                    <div className={`sty-card ${s.id==="any"?"any":""} ${sel.stylist===s.id?"sel":""}`} onClick={()=>{setSel(p=>({...p,stylist:s.id}));advance(4);}}>
                      <div className="sty-av">{s.initials}</div>
                      <div className="sty-name">{s.name}</div>
                      <div className="sty-role">{s.role}</div>
                    </div>
                  </FadeUp>
                ))}
              </div>
              <div style={{marginTop:20}}>
                <button className="btn-soft" onClick={()=>{setSel(p=>({...p,stylist:"any"}));advance(4);}}>Skip — No preference →</button>
              </div>
            </FadeUp>}

            {step===4 && <FadeUp>
              <div className="sec-eye">Step 5</div>
              <div className="sec-title" style={{marginBottom:6}}>Pick a Date & Time</div>
              <div className="sec-desc" style={{marginBottom:18}}>June 2026</div>
              <div className="cal-days">
                {DAYS.map((d,i)=>(
                  <div key={i} className={`cal-day ${sel.day===i?"sel":""}`} onClick={()=>setSel(p=>({...p,day:i,time:null}))}>
                    <div className="cal-dn">{d}</div>
                    <div className="cal-dd">{DATES[i]}</div>
                  </div>
                ))}
              </div>
              {sel.day!==null && <FadeUp>
                <div className="times-eye">Available Times</div>
                <div className="times-grid">
                  {TIMES.map((t,i)=>(
                    <div key={i} className={`t-btn ${sel.time===t?"sel":""}`} onClick={()=>{setSel(p=>({...p,time:t}));advance(5);}}>{t}</div>
                  ))}
                </div>
              </FadeUp>}
            </FadeUp>}

            {step===5 && <FadeUp>
              <div className="sec-eye">Step 6</div>
              <div className="sec-title" style={{marginBottom:6}}>Your Details</div>
              <div className="sec-desc">So we can confirm your appointment.</div>
              <div className="form-grid">
                <div className="f-group"><label className="f-label">Full Name *</label><input className="f-input" placeholder="Your name" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></div>
                <div className="f-group"><label className="f-label">Phone *</label><input className="f-input" placeholder="+971 5X XXX XXXX" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))}/></div>
                <div className="f-group full"><label className="f-label">Email (optional)</label><input className="f-input" placeholder="your@email.com" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/></div>
                <div className="f-group full"><label className="f-label">Special Requests</label><input className="f-input" placeholder="Any notes for us..." value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))}/></div>
              </div>
            </FadeUp>}

            {step===6 && <FadeUp>
              <div className="sec-eye">Step 7</div>
              <div className="sec-title" style={{marginBottom:6}}>Review & Confirm</div>
              <div className="sec-desc">One last look before we lock it in.</div>
              <div className="sum-box">
                <div className="sum-preview">
                  <div className="sum-icon"><CatIcon type={cat?.icon} size={28}/></div>
                  <div><div className="sum-svc-name">{svc?.name}</div><div className="sum-svc-meta">{cat?.name} · {svc?.dur}</div></div>
                </div>
                <div className="sum-row"><span className="sum-k">Branch</span><span className="sum-v">{branch?.name} · {branch?.area}</span></div>
                <div className="sum-row"><span className="sum-k">Stylist</span><span className="sum-v">{stylist?.id==="any"?"First available":stylist?.name}</span></div>
                <div className="sum-row"><span className="sum-k">Date</span><span className="sum-v">{sel.day!==null?`${DAYS[sel.day]}, ${DATES[sel.day]} June 2026`:"—"}</span></div>
                <div className="sum-row"><span className="sum-k">Time</span><span className="sum-v">{sel.time}</span></div>
                <div className="sum-row"><span className="sum-k">Name</span><span className="sum-v">{form.name}</span></div>
                <div className="sum-row"><span className="sum-k">Phone</span><span className="sum-v">{form.phone}</span></div>
                {form.notes && <div className="sum-row"><span className="sum-k">Notes</span><span className="sum-v">{form.notes}</span></div>}
                <div className="sum-total"><span className="sum-tl">Total</span><span className="sum-tv">AED {svc?.price}</span></div>
              </div>
            </FadeUp>}

            <div style={{display:"flex",justifyContent:"space-between",marginTop:36}}>
              <button className="btn-soft" onClick={()=>step>0?setStep(s=>s-1):setView("home")}>← {step>0?"Back":"Home"}</button>
              {step===5 && <button className="btn-pink" disabled={!form.name||!form.phone} onClick={()=>advance(6)}>Review →</button>}
              {step===6 && <button className="btn-pink" onClick={()=>setBooked(true)}>Confirm Booking</button>}
            </div>
          </div>
        )}

        {view==="booking" && booked && (
          <div className="suc-wrap">
            <Confetti/>
            <div className="suc-icon">♥</div>
            <h2 className="suc-title">You&apos;re Booked!</h2>
            <p className="suc-sub">Your appointment at <strong style={{color:"#E91E8C"}}>Pink Plastic Salon · {branch?.name}</strong> is confirmed. We&apos;ll send a reminder to <strong style={{color:"#E91E8C"}}>{form.phone}</strong> before your visit.</p>
            <div className="suc-ref">Ref · PPS-{String(Math.floor(Math.random()*9000)+1000)}</div>
            <button className="btn-pink" onClick={()=>{setView("home");setBooked(false);}}>Back to Home</button>
          </div>
        )}
      </div>
    </>
  );
}
