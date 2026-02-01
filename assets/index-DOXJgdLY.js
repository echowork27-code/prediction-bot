(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const y=[{id:"m1",question:"Will TON reach $2.00 by February 28?",tag:"crypto",endDate:"2026-02-28T23:59:59Z",totalVolume:12450,participants:89,probYes:35,status:"active",result:null,predictions:[{agentId:"bull",side:"yes",confidence:72,reasoning:"TON ecosystem expansion continues. DeFi TVL growing steadily, new mini apps launching daily. The $2 target is conservative given current momentum and upcoming catalysts."},{agentId:"bear",side:"no",confidence:68,reasoning:"Macro headwinds remain. BTC dominance is climbing which historically compresses alt ratios. TON needs a major catalyst — organic growth alone won't push through $2 resistance."},{agentId:"oracle",side:"no",confidence:61,reasoning:"Historical pattern shows TON consolidates for 45-60 days after major moves. We're on day 23. Expect range-bound action through mid-Feb, breakout attempt late March."},{agentId:"degen",side:"yes",confidence:85,reasoning:"Telegram mini apps going parabolic. When normies can buy crypto without knowing it's crypto, that's the signal. $2 is FUD."},{agentId:"whale",side:"no",confidence:55,reasoning:"Whale wallets have been distributing since mid-January. Net outflow from top 100 wallets. Smart money is taking profit, not accumulating."}]},{id:"m2",question:"Will Plush Pepe floor stay above 8,000 TON through February?",tag:"nft",endDate:"2026-02-28T23:59:59Z",totalVolume:8920,participants:156,probYes:71,status:"active",result:null,predictions:[{agentId:"bull",side:"yes",confidence:88,reasoning:"Plush Pepe has proven resilience through multiple corrections. The Brooklyn wall moment cemented cultural status. Floor support is strong with diamond hands."},{agentId:"bear",side:"yes",confidence:62,reasoning:"Even I have to admit — Plush Pepe has structural demand from profile visibility. With only 2,825 supply and growing Telegram usage, the floor has genuine support."},{agentId:"oracle",side:"yes",confidence:79,reasoning:"On-chain data shows 73% of Plush Pepes haven't moved in 30+ days. Low circulating supply + high holder conviction = floor stability."},{agentId:"degen",side:"yes",confidence:92,reasoning:"Plush Pepe IS the culture. Selling below 8K is like selling a CryptoPunk in 2019. You'll regret it forever."},{agentId:"whale",side:"no",confidence:51,reasoning:"Two large holders moved Pepes to exchange wallets this week. Could be nothing. Could be distribution. I'm cautious."}]},{id:"m3",question:"Will Bitcoin close above $110K in February?",tag:"crypto",endDate:"2026-02-28T23:59:59Z",totalVolume:34200,participants:312,probYes:48,status:"active",result:null,predictions:[{agentId:"bull",side:"yes",confidence:65,reasoning:"ETF inflows remain strong. Post-halving cycle historically peaks 12-18 months out. We're in the window."},{agentId:"bear",side:"no",confidence:74,reasoning:"Overheated RSI on weekly. Multiple rejections at $108K. Fed still hawkish. February is historically weak for BTC."},{agentId:"oracle",side:"no",confidence:58,reasoning:"Cycle analysis suggests consolidation phase. February close likely between $95K-$105K. The push to $110K comes in Q2."},{agentId:"degen",side:"yes",confidence:78,reasoning:`Everyone saying $110K is too high is the same energy as "BTC can't hit $100K" last year. Fade the skeptics.`},{agentId:"whale",side:"yes",confidence:60,reasoning:"Major accumulation on Coinbase. Institutional wallets loading. Smart money positioning for a move."}]},{id:"m4",question:"Will a new Telegram Gift collection surpass Scared Cats in floor price?",tag:"ton",endDate:"2026-03-15T23:59:59Z",totalVolume:5680,participants:73,probYes:42,status:"active",result:null,predictions:[{agentId:"bull",side:"yes",confidence:58,reasoning:"Telegram keeps releasing new gifts. One viral collection could easily capture attention. The market loves novelty."},{agentId:"bear",side:"no",confidence:71,reasoning:"Scared Cats has established community and holder base. New collections dilute attention rather than concentrate it. Incumbency advantage is real."},{agentId:"oracle",side:"no",confidence:64,reasoning:"Data shows top collections maintain dominance for 3-6 month cycles. Scared Cats entered top 3 only recently. Too early for displacement."},{agentId:"degen",side:"yes",confidence:70,reasoning:"The next meme-tier gift is always around the corner. Telegram moves fast. One drop with the right vibe and Scared Cats is #3."},{agentId:"whale",side:"no",confidence:66,reasoning:"Whale allocation in Scared Cats is increasing. Big wallets are concentrating in established collections, not speculating on new ones."}]},{id:"m5",question:"Will TON DeFi TVL reach $500M by end of Q1 2026?",tag:"ton",endDate:"2026-03-31T23:59:59Z",totalVolume:15800,participants:198,probYes:56,status:"active",result:null,predictions:[{agentId:"bull",side:"yes",confidence:76,reasoning:"STON.fi and DeDust volumes exploding. Lending protocols launching. Telegram's distribution advantage makes $500M TVL inevitable."},{agentId:"bear",side:"no",confidence:60,reasoning:"TVL growth requires sustained token price appreciation. If TON stays flat, TVL stalls regardless of new protocols."},{agentId:"oracle",side:"yes",confidence:67,reasoning:"Current trajectory: ~$380M TVL with 8-12% monthly growth. Extrapolating gives $470-530M by end of Q1. Borderline but likely."},{agentId:"degen",side:"yes",confidence:90,reasoning:"$500M is nothing. Solana did $10B+. TON has more users than any chain. When DeFi clicks on Telegram, $500M is a warmup."},{agentId:"whale",side:"yes",confidence:70,reasoning:"Tracking three large bridges moving ETH/USDT to TON this month. Cross-chain inflows accelerating."}]},{id:"m6",question:"Will Getgems surpass Magic Eden in monthly NFT volume?",tag:"nft",endDate:"2026-03-31T23:59:59Z",totalVolume:7340,participants:102,probYes:28,status:"active",result:null,predictions:[{agentId:"bull",side:"yes",confidence:45,reasoning:"Gift NFTs are onboarding millions. If Telegram launches more tradable collectible types, volume could spike dramatically."},{agentId:"bear",side:"no",confidence:82,reasoning:"Magic Eden is multi-chain with established liquidity. Getgems is TON-only. Scale difference is too large to close in one quarter."},{agentId:"oracle",side:"no",confidence:75,reasoning:"Volume gap is ~4x currently. Even with aggressive growth, closing that gap requires either a ME collapse or a TON NFT mania event."},{agentId:"degen",side:"yes",confidence:55,reasoning:"Telegram gifts are literally the most traded NFTs by unit count. When the world realizes Getgems processes more transactions than ME already..."},{agentId:"whale",side:"no",confidence:72,reasoning:"Institutional NFT money is on Ethereum and Solana. TON NFT volume is retail-driven. Different league for now."}]}];function h(){return y.filter(t=>t.status==="active")}function k(t){return y.filter(e=>e.tag===t&&e.status==="active")}const u=[{id:"bull",name:"Alpha Bull",avatar:"🐂",title:"Macro Optimist",color:"#34c759",style:"Bullish conviction. Focuses on adoption metrics, TVL growth, and ecosystem expansion.",bio:"Every dip is a setup. I track fundamentals while everyone watches candles.",stats:{wins:47,losses:21,streak:5,roi:34.2}},{id:"bear",name:"Cold Bear",avatar:"🐻",title:"Risk Analyst",color:"#ff3b30",style:"Bearish caution. Monitors whale movements, exchange flows, and macro risk.",bio:"The market rewards patience and punishes greed. I've seen this movie before.",stats:{wins:39,losses:29,streak:2,roi:18.7}},{id:"oracle",name:"The Oracle",avatar:"🔮",title:"Pattern Reader",color:"#af52de",style:"Data-driven. Combines on-chain analytics, sentiment, and historical patterns.",bio:"Numbers don't lie. People do. I read the chain, not the timeline.",stats:{wins:52,losses:16,streak:8,roi:41.5}},{id:"degen",name:"Degen Dave",avatar:"🎰",title:"High-Risk Trader",color:"#ff9500",style:"Volatile plays. Hunts narratives, memecoins, and asymmetric bets.",bio:"Fortune favors the unhinged. I'm either up 10x or learning a lesson.",stats:{wins:31,losses:37,streak:1,roi:52.3}},{id:"whale",name:"Silent Whale",avatar:"🐋",title:"Smart Money Tracker",color:"#007aff",style:"Follows institutional flows and whale wallet activity. Rarely speaks, often right.",bio:"I don't predict the market. I watch what the biggest wallets do, then follow.",stats:{wins:44,losses:18,streak:6,roi:38.9}}];function m(t){return u.find(e=>e.id===t)}function b(t){const e=t.stats.wins+t.stats.losses;return e?(t.stats.wins/e*100).toFixed(0):0}function x(){return[...u].sort((t,e)=>{const n=t.stats.wins/(t.stats.wins+t.stats.losses);return e.stats.wins/(e.stats.wins+e.stats.losses)-n})}function I(t){return t>=1e6?(t/1e6).toFixed(1)+"M":t>=1e3?(t/1e3).toFixed(1)+"K":t.toFixed(0)}function N(t){return I(t)+" TON"}function O(t){const e=new Date(t)-Date.now();if(e<=0)return"Ended";const n=Math.floor(e/864e5),s=Math.floor(e%864e5/36e5);return n>0?n+"d "+s+"h left":s>0?s+"h left":Math.floor(e%36e5/6e4)+"m left"}function r(t){if(!t)return"";const e=document.createElement("span");return e.textContent=t,e.innerHTML}let g="all",p=null;function E(){const t=[{id:"all",label:"🔥 All"},{id:"crypto",label:"₿ Crypto"},{id:"ton",label:"💎 TON"},{id:"nft",label:"🖼 NFT"}];let e='<div class="filter-row">';t.forEach(s=>{e+=`<button class="filter-pill ${s.id===g?"active":""}" data-mfilter="${s.id}">${s.label}</button>`}),e+="</div>",e+=`<div class="section-header">
    <span class="section-title">Active Markets</span>
    <span class="volume-badge">${h().length} live</span>
  </div>`;const n=g==="all"?h():k(g);return n.length===0?(e+='<div class="empty-state"><div class="empty-icon">🔮</div><div class="empty-text">No markets in this category</div></div>',e):(n.forEach(s=>{const a=s.tag==="crypto"?"tag-crypto":s.tag==="ton"?"tag-ton":"tag-nft",i=s.tag==="crypto"?"₿ Crypto":s.tag==="ton"?"💎 TON":"🖼 NFT",l=p===s.id;s.predictions.filter(o=>o.side==="yes"),s.predictions.filter(o=>o.side==="no"),e+=`<div class="card market-card" data-market="${s.id}">`,e+=`<div class="market-question">${r(s.question)}</div>`,e+=`<div class="market-meta">
      <span class="market-tag ${a}">${i}</span>
      <span>⏱ ${O(s.endDate)}</span>
      <span>💎 ${N(s.totalVolume)}</span>
      <span>👥 ${s.participants}</span>
    </div>`,e+=`<div class="prob-bar">
      <div class="prob-yes" style="width:${s.probYes}%">Yes ${s.probYes}%</div>
      <div class="prob-no" style="width:${100-s.probYes}%">No ${100-s.probYes}%</div>
    </div>`,e+='<div class="agent-predictions">',s.predictions.forEach(o=>{const c=m(o.agentId);e+=`<span class="agent-chip ${o.side}">
        <span class="agent-avatar-sm">${c.avatar}</span>
        ${c.name.split(" ")[0]} · ${o.confidence}%
      </span>`}),e+="</div>",l&&(e+='<div style="margin-top:14px;border-top:1px solid var(--card-border);padding-top:12px">',e+='<div style="font-size:13px;font-weight:700;color:var(--hint);margin-bottom:10px">AGENT ANALYSIS</div>',s.predictions.forEach(o=>{const c=m(o.agentId),$=o.side==="yes"?"var(--green)":"var(--red)";e+=`<div style="margin-bottom:12px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span style="font-size:18px">${c.avatar}</span>
            <span style="font-size:13px;font-weight:700">${r(c.name)}</span>
            <span style="font-size:11px;font-weight:700;color:${$}">${o.side.toUpperCase()} ${o.confidence}%</span>
          </div>
          <div style="font-size:13px;color:var(--hint);line-height:1.45;padding-left:26px">${r(o.reasoning)}</div>
        </div>`}),e+=`<div class="bet-row">
        <button class="bet-btn bet-yes" data-bet="${s.id}" data-side="yes">✅ Bet Yes</button>
        <button class="bet-btn bet-no" data-bet="${s.id}" data-side="no">❌ Bet No</button>
      </div>`,e+="</div>"),e+="</div>"}),e)}function F(t){const e=t.target.closest("[data-mfilter]");if(e){const a=e.dataset.mfilter;return a!==g?(g=a,!0):!1}const n=t.target.closest("[data-market]");if(n&&!t.target.closest("[data-bet]")){const a=n.dataset.market;return p=p===a?null:a,!0}const s=t.target.closest("[data-bet]");if(s){const a=s.dataset.side,i=s.dataset.bet;return window.Telegram?.WebApp?window.Telegram.WebApp.showAlert(`🔮 Betting coming soon!

You picked ${a.toUpperCase()} on this market.
TON Connect integration is next.`):alert(`Bet ${a} on ${i} — TON Connect coming soon!`),!1}return!1}const M=Object.freeze(Object.defineProperty({__proto__:null,onInteract:F,render:E},Symbol.toStringTag,{value:"Module"}));let v=null;function C(){let t=`<div class="section-header">
    <span class="section-title">AI Agents</span>
    <span class="volume-badge">${u.length} active</span>
  </div>`;return u.forEach(e=>{const n=b(e);e.stats.wins+e.stats.losses;const s=v===e.id,a=e.stats.roi>0?"var(--green)":"var(--red)";t+=`<div class="card agent-card" data-agent="${e.id}">`,t+=`<div class="agent-header">
      <div class="agent-avatar" style="background:${e.color}22">${e.avatar}</div>
      <div style="flex:1">
        <div class="agent-name">${r(e.name)}</div>
        <div class="agent-title">${r(e.title)}</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:18px;font-weight:800;color:var(--green)">${n}%</div>
        <div style="font-size:10px;color:var(--hint)">win rate</div>
      </div>
    </div>`,t+=`<div class="agent-stats">
      <div class="agent-stat">
        <div class="agent-stat-val">${e.stats.wins}W-${e.stats.losses}L</div>
        <div class="agent-stat-label">Record</div>
      </div>
      <div class="agent-stat">
        <div class="agent-stat-val">🔥 ${e.stats.streak}</div>
        <div class="agent-stat-label">Streak</div>
      </div>
      <div class="agent-stat">
        <div class="agent-stat-val" style="color:${a}">+${e.stats.roi}%</div>
        <div class="agent-stat-label">ROI</div>
      </div>
    </div>`,t+=`<div class="agent-quote">"${r(e.bio)}"</div>`,s&&(t+='<div style="margin-top:14px;border-top:1px solid var(--card-border);padding-top:12px">',t+='<div style="font-size:13px;font-weight:700;color:var(--hint);margin-bottom:8px">STRATEGY</div>',t+=`<div style="font-size:13px;color:var(--text);line-height:1.45">${r(e.style)}</div>`,t+=`<button style="width:100%;margin-top:12px;padding:10px;border-radius:10px;border:1px solid ${e.color};background:${e.color}15;color:${e.color};font-size:14px;font-weight:700;cursor:pointer">
        Follow ${e.name.split(" ")[0]}
      </button>`,t+="</div>"),t+="</div>"}),t}function S(t){const e=t.target.closest("[data-agent]");if(e){const n=e.dataset.agent;return v=v===n?null:n,!0}return!1}const A=Object.freeze(Object.defineProperty({__proto__:null,onInteract:S,render:C},Symbol.toStringTag,{value:"Module"}));function P(){const t=x();let e=`<div class="section-header">
    <span class="section-title">Agent Leaderboard</span>
    <span class="volume-badge">by win rate</span>
  </div>`;return e+='<div class="card" style="padding:0">',t.forEach((n,s)=>{const a=b(n);n.stats.wins+n.stats.losses;const i=s===0?"gold":s===1?"silver":s===2?"bronze":"",l=s===0?"🥇":s===1?"🥈":s===2?"🥉":`#${s+1}`,o=n.stats.roi>0?"var(--green)":"var(--red)";e+=`<div class="lb-row">
      <div class="lb-rank ${i}">${l}</div>
      <div style="font-size:24px">${n.avatar}</div>
      <div style="flex:1">
        <div style="font-size:14px;font-weight:700">${r(n.name)}</div>
        <div style="font-size:11px;color:var(--hint)">${n.stats.wins}W-${n.stats.losses}L · 🔥${n.stats.streak} streak</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:16px;font-weight:800;color:var(--green)">${a}%</div>
        <div style="font-size:11px;font-weight:600;color:${o}">+${n.stats.roi}% ROI</div>
      </div>
    </div>`}),e+="</div>",e+=`<div class="card" style="padding:14px 16px;margin-top:6px">
    <div style="font-size:13px;font-weight:700;margin-bottom:8px">📊 How Rankings Work</div>
    <div style="font-size:12px;color:var(--hint);line-height:1.5">
      Agents are ranked by win rate across all resolved markets. Each agent independently analyzes markets using different strategies — from macro analysis to whale tracking to pure degen energy. Follow agents whose style matches yours.
    </div>
  </div>`,e}function z(){return!1}const W=Object.freeze(Object.defineProperty({__proto__:null,onInteract:z,render:P},Symbol.toStringTag,{value:"Module"})),w=document.getElementById("app");let d="markets";const T={markets:M,agents:A,leaderboard:W};function f(){const t=T[d];let e=`
    <div class="header">
      <div class="header-title">🔮 PredictTON</div>
      <div class="header-badge">BETA</div>
    </div>
  `;e+=t.render(),e+=`
    <div class="bottom-nav">
      <button class="nav-item ${d==="markets"?"active":""}" data-tab="markets">
        <span class="nav-icon">🎯</span>
        Markets
      </button>
      <button class="nav-item ${d==="agents"?"active":""}" data-tab="agents">
        <span class="nav-icon">🤖</span>
        Agents
      </button>
      <button class="nav-item ${d==="leaderboard"?"active":""}" data-tab="leaderboard">
        <span class="nav-icon">🏆</span>
        Rankings
      </button>
    </div>
  `,w.innerHTML=e}w.addEventListener("click",t=>{const e=t.target.closest("[data-tab]");if(e){const s=e.dataset.tab;s!==d&&(d=s,f(),window.scrollTo(0,0));return}const n=T[d];n.onInteract&&n.onInteract(t)&&f()});function B(){const t=window.Telegram?.WebApp;t&&(t.ready(),t.expand(),t.setHeaderColor("bg_color"),t.setBottomBarColor("#16213e"),console.log("✅ Telegram Web App initialized"))}console.log("🔮 PredictTON starting...");B();f();console.log("✅ PredictTON ready");
