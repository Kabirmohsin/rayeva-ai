import { useState } from 'react'
import CategoryPage from './pages/CategoryPage'
import ProposalPage from './pages/ProposalPage'

function App() {
  const [activePage, setActivePage] = useState('category')

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; overflow: hidden; }

        body {
          font-family: 'Plus Jakarta Sans', sans-serif;
          background: #0a0a0f;
          color: #e8e8f0;
          -webkit-font-smoothing: antialiased;
        }

        .root { display: flex; height: 100vh; width: 100vw; overflow: hidden; }

        .sidebar {
          width: 220px; min-width: 220px; height: 100vh;
          background: #0d0d14;
          border-right: 1px solid rgba(255,255,255,0.06);
          display: flex; flex-direction: column;
          overflow: hidden;
        }

        .sidebar-top {
          padding: 24px 20px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .logo { display: flex; align-items: center; gap: 10px; }

        .logo-mark {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
          box-shadow: 0 4px 16px rgba(34,197,94,0.3);
        }

        .logo-name { font-size: 16px; font-weight: 800; color: #f0f0f8; letter-spacing: -0.03em; }
        .logo-tag { font-size: 10px; color: #4a4a6a; font-weight: 500; margin-top: 1px; }

        .sidebar-nav { padding: 16px 12px; flex: 1; }

        .nav-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: #3a3a5a;
          padding: 0 8px; margin-bottom: 6px; margin-top: 8px;
        }

        .nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 10px;
          border: 1px solid transparent; background: transparent;
          color: #6a6a8a; font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px; font-weight: 500; cursor: pointer;
          width: 100%; text-align: left; transition: all 0.15s; margin-bottom: 2px;
        }

        .nav-item:hover { background: rgba(255,255,255,0.04); color: #c0c0d8; }

        .nav-item.active {
          background: rgba(34,197,94,0.1);
          border-color: rgba(34,197,94,0.2);
          color: #22c55e;
        }

        .nav-item .ni { font-size: 15px; width: 18px; text-align: center; flex-shrink: 0; }

        .nbadge {
          margin-left: auto; font-size: 10px;
          background: rgba(34,197,94,0.15); color: #22c55e;
          padding: 2px 7px; border-radius: 100px; font-weight: 600;
        }

        .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; background: #0a0a0f; }

        .topbar {
          padding: 16px 28px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(10,10,15,0.9);
          backdrop-filter: blur(10px);
          flex-shrink: 0;
          display: flex; align-items: center; justify-content: space-between;
        }

        .topbar-title { font-size: 15px; font-weight: 700; color: #e8e8f0; letter-spacing: -0.02em; }
        .topbar-sub { font-size: 12px; color: #4a4a6a; margin-top: 2px; font-weight: 400; }

        .status-pill {
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: #22c55e;
          background: rgba(34,197,94,0.08);
          border: 1px solid rgba(34,197,94,0.18);
          padding: 6px 14px; border-radius: 100px;
          font-weight: 600; flex-shrink: 0;
        }

        .s-dot { width: 6px; height: 6px; background: #22c55e; border-radius: 50%; animation: pulse 2s infinite; }

        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }

        .page { flex: 1; overflow-y: auto; padding: 24px 28px; animation: fadeIn 0.25s ease; }

        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

        .grid2col { display: grid; grid-template-columns: 420px 1fr; gap: 20px; align-items: start; }

        .card { background: #111118; border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; overflow: hidden; }

        .card-hd {
          padding: 18px 22px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex; align-items: center; gap: 12px;
        }

        .card-ico {
          width: 36px; height: 36px;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.2);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; flex-shrink: 0;
        }

        .card-hd-info h3 { font-size: 14px; font-weight: 700; color: #e8e8f0; letter-spacing: -0.01em; }
        .card-hd-info p { font-size: 11.5px; color: #4a4a6a; margin-top: 2px; }
        .card-bd { padding: 20px 22px; }

        .field { margin-bottom: 15px; }

        .field label {
          display: block; font-size: 11px; font-weight: 700;
          color: #4a4a6a; text-transform: uppercase;
          letter-spacing: 0.08em; margin-bottom: 7px;
        }

        .field input, .field textarea {
          width: 100%; background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px; padding: 10px 13px;
          color: #e8e8f0; font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px; outline: none; transition: all 0.15s; resize: none;
        }

        .field input::placeholder, .field textarea::placeholder { color: #2a2a4a; }

        .field input:focus, .field textarea:focus {
          border-color: rgba(34,197,94,0.4);
          background: rgba(34,197,94,0.04);
          box-shadow: 0 0 0 3px rgba(34,197,94,0.08);
        }

        .frow { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

        .btn {
          width: 100%; padding: 11px 16px; background: #22c55e; color: #fff;
          border: none; border-radius: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px; font-weight: 700; cursor: pointer;
          transition: all 0.15s; display: flex; align-items: center;
          justify-content: center; gap: 7px; margin-top: 16px;
        }

        .btn:hover:not(:disabled) { background: #16a34a; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(34,197,94,0.25); }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

        .err {
          background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2);
          color: #f87171; padding: 9px 13px; border-radius: 8px;
          font-size: 12.5px; margin-top: 12px;
        }

        .empty {
          background: #111118; border: 1px dashed rgba(255,255,255,0.08);
          border-radius: 16px; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 60px 24px; text-align: center; gap: 8px; min-height: 300px;
        }

        .empty .ei { font-size: 30px; opacity: 0.3; margin-bottom: 6px; }
        .empty p { font-size: 13px; color: #4a4a6a; }
        .empty span { font-size: 11.5px; color: #2a2a4a; }

        .result { background: #111118; border: 1px solid rgba(34,197,94,0.15); border-radius: 16px; overflow: hidden; animation: fadeIn 0.3s ease; }

        .result-hd {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 20px; border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(34,197,94,0.04);
        }

        .result-hd-l { display: flex; align-items: center; gap: 8px; }
        .rdot { width: 7px; height: 7px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 8px #22c55e; animation: pulse 2s infinite; }
        .result-hd span { font-size: 13px; font-weight: 700; color: #e8e8f0; }
        .result-hd time { font-size: 11px; color: #3a3a5a; }
        .result-bd { padding: 20px; }

        .info-row { display: flex; gap: 10px; margin-bottom: 16px; }

        .ibox { flex: 1; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 12px 14px; }
        .ibox .il { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #3a3a5a; margin-bottom: 5px; }
        .ibox .iv { font-size: 14px; font-weight: 600; color: #e8e8f0; }

        .sec { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #3a3a5a; margin-bottom: 9px; margin-top: 14px; }

        .tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .tag { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: #8a8ab0; padding: 4px 11px; border-radius: 6px; font-size: 12px; }
        .gtag { background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); color: #22c55e; padding: 4px 11px; border-radius: 6px; font-size: 12px; font-weight: 500; }

        .div { height: 1px; background: rgba(255,255,255,0.05); margin: 14px 0; }

        .brow { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-bottom: 18px; }
        .bbox { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 14px; text-align: center; }
        .bbox.hi { border-color: rgba(34,197,94,0.25); background: rgba(34,197,94,0.06); }
        .bbox .bl { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #3a3a5a; margin-bottom: 6px; }
        .bbox .bv { font-size: 20px; font-weight: 800; color: #e8e8f0; letter-spacing: -0.02em; }
        .bbox.hi .bv { color: #22c55e; }

        .tbl { width: 100%; border-collapse: collapse; }
        .tbl th { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #3a3a5a; padding: 8px 10px; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .tbl td { padding: 11px 10px; font-size: 12.5px; border-bottom: 1px solid rgba(255,255,255,0.03); color: #c0c0d8; }
        .tbl tr:last-child td { border-bottom: none; }
        .tbl tr:hover td { background: rgba(255,255,255,0.02); }
        .tbl .tg { color: #22c55e; font-weight: 700; }
        .tbl .td { color: #4a4a6a; }

        .impact { background: rgba(34,197,94,0.06); border: 1px solid rgba(34,197,94,0.15); border-radius: 10px; padding: 14px 16px; margin-top: 14px; }
        .impact .itl { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #22c55e; margin-bottom: 7px; }
        .impact p { font-size: 12.5px; color: rgba(200,200,220,0.7); line-height: 1.7; }

        .spin { width: 13px; height: 13px; border: 2px solid rgba(255,255,255,0.2); border-top-color: white; border-radius: 50%; animation: rot 0.6s linear infinite; }
        @keyframes rot { to{transform:rotate(360deg)} }
      `}</style>

      <div className="root">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-top">
            <div className="logo">
              <div className="logo-mark">🌿</div>
              <div>
                <div className="logo-name">Rayeva</div>
                <div className="logo-tag">AI Commerce Platform</div>
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-label">Modules</div>
            <button className={`nav-item ${activePage === 'category' ? 'active' : ''}`} onClick={() => setActivePage('category')}>
              <span className="ni">🏷️</span>
              Auto Category
              {activePage === 'category' && <span className="nbadge">Active</span>}
            </button>
            <button className={`nav-item ${activePage === 'proposal' ? 'active' : ''}`} onClick={() => setActivePage('proposal')}>
              <span className="ni">📋</span>
              B2B Proposal
              {activePage === 'proposal' && <span className="nbadge">Active</span>}
            </button>
          </nav>
        </aside>

        {/* MAIN */}
        <div className="main">
          <div className="topbar">
            <div>
              <div className="topbar-title">
                {activePage === 'category' ? 'Auto Category & Tag Generator' : 'B2B Proposal Generator'}
              </div>
              <div className="topbar-sub">
                {activePage === 'category'
                  ? 'Assign categories, SEO tags and sustainability filters automatically'
                  : 'Generate intelligent sustainable product proposals within budget'}
              </div>
            </div>
            <div className="status-pill">
              <div className="s-dot" /> AI Ready
            </div>
          </div>

          <div className="page" key={activePage}>
            {activePage === 'category' && <CategoryPage />}
            {activePage === 'proposal' && <ProposalPage />}
          </div>
        </div>

      </div>
    </>
  )
}

export default App