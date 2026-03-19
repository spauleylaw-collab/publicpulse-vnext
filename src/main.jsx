
import React, { useMemo, useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, NavLink, Routes, Route, useLocation } from 'react-router-dom';
import './styles.css';

const summaryLines = [
  ["Flooding is worsening on Burlington Ave.", "Hastings Utilities is responding."],
  ["Traffic is backing up near the middle school.", "Hastings Police is responding."],
  ["Lighting is out at Lib’s Park.", "City Parks is responding."]
];

const mapItems = [
  {id:1,title:"Flooding is worsening on Burlington Ave.",response:"Hastings Utilities is responding.",status:"Under Review",color:"orange",reports:18,x:58,y:42,detail:"Updated 1 hour ago"},
  {id:2,title:"Traffic is backing up near the middle school.",response:"Hastings Police is responding.",status:"Work in Progress",color:"blue",reports:11,x:26,y:60,detail:"Updated 28 minutes ago"},
  {id:3,title:"Lighting is out at Lib’s Park.",response:"City Parks is responding.",status:"Concern Received",color:"red",reports:6,x:72,y:28,detail:"Updated 2 hours ago"}
];

const commandIssues = [
  {id:1,title:"Flooding — Burlington Ave",meta:"18 reports • High traffic • Safety risk",recommendation:"Long-term drainage improvement",reasons:["Repeat issue","Highest impact area"],options:[{name:"Clear storm drains",sub:"Low cost • Immediate relief"},{name:"Inspect drainage system",sub:"Moderate cost • Prevent recurrence"},{name:"Upgrade drainage infrastructure",sub:"High cost • Long-term solution"},{name:"Monitor and reassess",sub:"No cost • Short-term watch"}],budget:{allocated:"$2.1M",spent:"$1.4M",remaining:"$700K",after:"$675K"}},
  {id:2,title:"Traffic — Middle School",meta:"11 reports • Peak hours • Moderate risk",recommendation:"Adjust traffic pattern at dismissal",reasons:["Recurring congestion","School safety concern"],options:[{name:"Temporary officer presence",sub:"Fast relief • Short-term"},{name:"Signal timing review",sub:"Moderate cost • Better flow"},{name:"Redesign pickup pattern",sub:"Higher effort • Long-term"},{name:"Monitor and reassess",sub:"No cost • Short-term watch"}],budget:{allocated:"$1.6M",spent:"$930K",remaining:"$670K",after:"$655K"}},
  {id:3,title:"Lighting — Lib’s Park",meta:"6 reports • Low traffic • Low risk",recommendation:"Replace failed lighting fixtures",reasons:["Public visibility","Low-cost fix"],options:[{name:"Inspect lighting circuit",sub:"Fast check • Low cost"},{name:"Replace fixture heads",sub:"Moderate cost • Better coverage"},{name:"Upgrade park lighting",sub:"Higher cost • Long-term"},{name:"Monitor and reassess",sub:"No cost • Short-term watch"}],budget:{allocated:"$950K",spent:"$420K",remaining:"$530K",after:"$525K"}}
];

function statusClass(status){
  if(status === 'Concern Received') return 'status-red';
  if(status === 'Under Review') return 'status-orange';
  if(status === 'Work in Progress') return 'status-blue';
  return 'status-green';
}

function Shell({children}){
  return (
    <div className="app">
      <div className="topbar">
        <div className="header">
          <div className="brand">Hastings Community Pulse</div>
          <div className="subbrand">Powered by PublicPulse • Pilot</div>
          <div className="weather">☀️ 75°</div>
        </div>
      </div>
      <div className="content">{children}</div>
      <div className="bottom-nav">
        <div className="bottom-inner">
          <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}><div>⌂</div><div>Home</div></NavLink>
          <NavLink to="/command" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}><div>◫</div><div>Command</div></NavLink>
        </div>
      </div>
    </div>
  );
}

function HomePage(){
  const [summaryIdx, setSummaryIdx] = useState(0);
  const [selectedPin, setSelectedPin] = useState(mapItems[0]);
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setSummaryIdx(prev => (prev + 1) % summaryLines.length), 3500);
    return () => clearInterval(id);
  }, []);

  const deck = [selectedPin, ...mapItems.filter(x => x.id !== selectedPin.id)].slice(0,3);

  return (
    <>
      <div className="layout-grid">
        <div>
          <div className="hero-map-card">
            <div className="map">
              <div className="map-label" style={{left:18,top:24}}>Downtown</div>
              <div className="map-label" style={{left:280,top:40}}>Lib’s Park</div>
              <div className="map-label" style={{left:26,top:270}}>Middle School</div>

              <div className="heat red" style={{left:'72%', top:'28%', width:110, height:110}} />
              <div className="heat orange" style={{left:'58%', top:'42%', width:140, height:140}} />
              <div className="heat green" style={{left:'26%', top:'60%', width:96, height:96}} />

              {mapItems.map(item => (
                <button key={item.id} className={`pin ${item.color}`} style={{left:`${item.x}%`, top:`${item.y}%`}} onClick={() => setSelectedPin(item)}>
                  {item.reports}
                </button>
              ))}

              <div className="legend">
                <span className="dot red"></span>
                <span className="dot orange"></span>
                <span className="dot blue"></span>
                <span className="dot green"></span>
              </div>

              <button className="fab" onClick={() => setShowReport(true)}>＋ Report</button>
            </div>
          </div>

          <div className="summary-card">
            <div className="section-title">Right Now in Hastings</div>
            <div className="section-sub">What needs attention and action</div>
            <div className="summary-text">
              {summaryLines[summaryIdx][0]}<br />{summaryLines[summaryIdx][1]}
            </div>
          </div>
        </div>

        <div className="deck-wrap">
          {deck.map(item => (
            <div className="deck-card" key={item.id}>
              <div className="deck-title">{item.title}</div>
              <span className={`status-pill ${statusClass(item.status)}`}>{item.status}</span>
              <div className="deck-line">{item.response}</div>
              <div className="deck-meta">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {showReport && <ReportOverlay onClose={() => setShowReport(false)} />}
    </>
  );
}

function ReportOverlay({onClose}){
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [photoAdded, setPhotoAdded] = useState(false);

  return (
    <div className="overlay">
      <div className="sheet">
        <div className="close-row"><button className="close-btn" onClick={onClose}>×</button></div>

        {step === 0 && <>
          <div className="sheet-title">Report an issue</div>
          <div className="step-copy">Tap where the issue is</div>
          <div className="map" style={{height:260,minHeight:260}} onClick={() => setStep(1)} />
        </>}

        {step === 1 && <>
          <div className="sheet-title">What’s happening here?</div>
          <div className="category-grid">
            {[['🛣️','Roads'],['💧','Drainage'],['⚡','Utilities'],['🚦','Traffic'],['🌳','Parks'],['🧹','Cleanliness'],['💡','Idea'],['•••','Other']].map(([icon,name]) => (
              <button className="tile" key={name} onClick={() => {setCategory(name); setStep(2);}}>
                <div className="tile-icon">{icon}</div>
                <div className="tile-name">{name}</div>
                <div className="tile-sub">Tap to select</div>
              </button>
            ))}
          </div>
        </>}

        {step === 2 && <>
          <div className="sheet-title">Describe briefly</div>
          <div className="mic-wrap">
            <button className="mic-btn" onClick={() => setDescription(prev => prev || `Issue reported for ${category.toLowerCase()}.`)}>🎤</button>
            <button className="small-link">or type instead</button>
          </div>
          <div className="field">
            <label>Description</label>
            <textarea className="textarea" placeholder="Describe briefly…" value={description} onChange={(e)=>setDescription(e.target.value)} />
          </div>
          <div className="action-row">
            <button className="action-btn action-secondary" onClick={() => setStep(1)}>Back</button>
            <button className="action-btn action-primary" onClick={() => setStep(3)} disabled={!description.trim()}>Next</button>
          </div>
        </>}

        {step === 3 && <>
          <div className="sheet-title">Add a photo</div>
          <div className="photo-box" onClick={() => setPhotoAdded(true)}>{photoAdded ? 'Photo added' : 'Add a photo (optional)'}</div>
          <div className="action-row">
            <button className="action-btn action-secondary" onClick={() => setStep(2)}>Back</button>
            <button className="action-btn action-primary" onClick={() => setStep(4)}>Continue</button>
          </div>
        </>}

        {step === 4 && <>
          <div className="sheet-title">Confirm</div>
          <div className="panel-card" style={{marginTop:14}}>
            <div className="issue-title">{category || 'Issue'}</div>
            <div className="issue-meta" style={{marginTop:8}}>{description}</div>
          </div>
          <div className="action-row">
            <button className="action-btn action-secondary" onClick={() => setStep(3)}>Back</button>
            <button className="action-btn action-primary" onClick={() => setStep(5)}>Submit</button>
          </div>
        </>}

        {step === 5 && <div className="success-card">Thanks—your report helps improve Hastings.<div style={{marginTop:16}}><button className="action-btn action-primary" onClick={onClose}>Done</button></div></div>}
      </div>
    </div>
  );
}

function CommandPage(){
  const [activeId, setActiveId] = useState(1);
  const active = useMemo(() => commandIssues.find(x => x.id === activeId) || commandIssues[0], [activeId]);

  return (
    <>
      <div className="mode-switch">
        <div className="mode-btn primary">Command Center</div>
        <div className="mode-btn secondary">Live city view</div>
      </div>

      <div className="command-card">
        <div className="command-grid">
          <div className="panel-card">
            <div className="panel-head">Right Now</div>
            {commandIssues.map(issue => (
              <button key={issue.id} className={`issue-item ${issue.id === activeId ? 'active' : ''}`} onClick={() => setActiveId(issue.id)}>
                <div className="issue-title">{issue.title}</div>
                <div className="issue-meta">{issue.meta}</div>
              </button>
            ))}
          </div>

          <div className="panel-card">
            <div className="panel-head">Next Move</div>
            <div className="section-sub" style={{marginTop:0}}>Based on current conditions</div>
            <div className="recommendation">
              <div className="recommendation-title">{active.recommendation}</div>
              <div className="reason-list">{active.reasons.map((r,i) => <div key={i}>• {r}</div>)}</div>
            </div>
            <div className="option-list">
              {active.options.map((opt,idx) => (
                <div className="option-card" key={idx}>
                  <div className="option-name">{opt.name}</div>
                  <div className="option-sub">{opt.sub}</div>
                </div>
              ))}
            </div>
            <div className="action-row">
              <button className="action-btn action-primary">Take Action</button>
              <button className="action-btn action-secondary">Ask Me Later</button>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-head">Budget Impact</div>
            <div className="kpi"><div className="kpi-label">Allocated</div><div className="kpi-value">{active.budget.allocated}</div></div>
            <div className="kpi"><div className="kpi-label">Spent</div><div className="kpi-value">{active.budget.spent}</div></div>
            <div className="kpi"><div className="kpi-label">Remaining</div><div className="kpi-value">{active.budget.remaining}</div></div>
            <div className="mini-note">After action: {active.budget.after} remaining</div>
          </div>
        </div>
      </div>
    </>
  );
}

function App(){
  return (
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/command" element={<CommandPage />} />
        </Routes>
      </Shell>
    </HashRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
