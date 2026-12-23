import { useState } from 'react';

function Hydrangea({ className = '' }) {
  const petals = Array.from({ length: 18 }, (_, i) => {
    const angle = (i * 137.5) * Math.PI / 180;
    const radius = 8 + (i % 4) * 8;
    const x = 50 + Math.cos(angle) * radius;
    const y = 50 + Math.sin(angle) * radius * .82;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`} className="hydra-floret" style={{ animationDelay: `${1.2 + i * .075}s` }}>
      <ellipse cx="0" cy="-4.5" rx="4.2" ry="6.2" fill={['#a9b5d9','#c0b4df','#d5c5e4','#9eacd2'][i % 4]} />
      <ellipse cx="0" cy="4.5" rx="4.2" ry="6.2" fill={['#8799c7','#aa9dce','#c1acd9','#8999c7'][i % 4]} transform="rotate(180)" />
      <circle r="2.1" fill="#f5e6c8" />
    </g>;
  });
  return <svg className={`flower-svg hydrangea ${className}`} viewBox="0 0 100 100" aria-label="Blooming blue and lavender hydrangea">{petals}</svg>;
}

function Lily({ className = '' }) {
  return <svg className={`flower-svg lily ${className}`} viewBox="0 0 150 150" aria-label="Blooming white lily">
    <g className="lily-bloom" transform="translate(75 72)">
      {[0,60,120,180,240,300].map((a,i)=><g key={a} transform={`rotate(${a})`} className="lily-petal" style={{animationDelay:`${1.1+i*.13}s`}}>
        <path d="M0 4 C-25 -5 -31 -38 0 -65 C31 -38 25 -5 0 4Z" fill={i%2?'#fff8ed':'#f8eee7'} stroke="#e9d9d3" strokeWidth="1.2" />
        <path d="M0 0 Q0 -27 0 -56" fill="none" stroke="#e6c9c0" strokeWidth="1" opacity=".8" />
        <circle cx="-5" cy="-29" r="1.1" fill="#d69c82"/><circle cx="5" cy="-36" r="1" fill="#d69c82"/>
      </g>)}
      <circle r="5" fill="#d9a65b" />
      {[0,1,2,3,4].map((n)=><g key={n} transform={`rotate(${n*72})`}><path d="M0 0 L0 -34" stroke="#d4a15a" strokeWidth="1.5"/><circle cx="0" cy="-35" r="2.2" fill="#c58b45"/></g>)}
    </g>
  </svg>;
}

function Bouquet() {
  return <div className="bouquet" aria-label="Hydrangeas and lilies in bloom">
    <svg className="stems" viewBox="0 0 500 390" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path className="stem stem-one" d="M245 380 Q228 280 205 185"/><path className="stem stem-two" d="M250 380 Q268 260 300 130"/><path className="stem stem-three" d="M248 380 Q180 285 130 220"/><path className="stem stem-four" d="M252 380 Q320 300 375 230"/>
      <path className="leaf" d="M229 310 Q158 267 151 302 Q177 340 229 310Z"/><path className="leaf" d="M269 290 Q337 245 347 280 Q320 318 269 290Z"/><path className="leaf" d="M239 350 Q182 323 177 350 Q198 378 239 350Z"/><path className="leaf" d="M266 344 Q321 315 329 341 Q306 368 266 344Z"/>
    </svg>
    <div className="bloom bloom-h1"><Hydrangea /></div><div className="bloom bloom-h2"><Hydrangea /></div>
    <div className="bloom bloom-l1"><Lily /></div><div className="bloom bloom-l2"><Lily /></div>
  </div>;
}

export default function App() {
  const [opened, setOpened] = useState(false);
  return <main className="scene">
    <div className="grain" />
    <div className="moon-glow" />
    <div className="stars" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,top:`${(i*61)%83}%`,animationDelay:`${(i%8)*.45}s`,opacity:.25+(i%5)*.12}} />)}</div>
    <div className="snow" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{left:`${(i*43)%100}%`,animationDuration:`${8+(i%7)*2}s`,animationDelay:`-${(i%9)*2}s`,width:`${2+i%3}px`,height:`${2+i%3}px`}} />)}</div>
    <header className="topline"><span>✦ A LITTLE CHRISTMAS SURPRISE ✦</span></header>
    <section className="content">
      <p className="eyebrow">for someone special</p>
      <h1>Some things are<br/><em>worth waiting</em> to bloom.</h1>
      <p className="intro">A little garden of flowers, made with you in mind.</p>
      <Bouquet />
      <div className="ground-glow" />
      {!opened ? <button className="open-button" onClick={()=>setOpened(true)}>Open your Christmas wish <span>↗</span></button> : <article className="message" key="message">
        <div className="message-star">✧</div>
        <p className="message-kicker">MERRY CHRISTMAS</p>
        <h2>To more moments<br/>with <em>you.</em></h2>
        <p className="message-copy">Merry Christmas! ❤️ I hope we get to spend another year together — making more memories, sharing little laughs, and finding happiness in the simplest moments. Here's to another beautiful year with you.</p>
        <div className="signoff">With love, always <span>♡</span></div>
      </article>}
    </section>
    <footer>MADE WITH A LITTLE LOVE <span>✦</span> CHRISTMAS 2026</footer>
  </main>;
}
