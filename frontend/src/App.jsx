import { useState } from 'react';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Bell,
  Search,
  Wallet,
  ChevronRight,
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',   icon: LayoutDashboard },
  { id: 'transactions', label: 'Transações',  icon: ArrowRightLeft },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  })();

  return (
    <div className="app-container">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-mark">
            <Wallet size={17} color="#fff" />
          </div>
          <div className="logo-wordmark">
            <span className="logo-title">eFinance</span>
            <span className="logo-sub">Personal</span>
          </div>
        </div>

        <span className="nav-section-label">Menu</span>
        <nav className="nav-menu">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              className={`nav-item${activeTab === id ? ' active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <span className="nav-item-icon"><Icon size={16} /></span>
              <span>{label}</span>
              {activeTab === id && (
                <ChevronRight size={12} style={{ marginLeft: 'auto', opacity: 0.3 }} />
              )}
            </a>
          ))}
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-footer">
          <div className="sidebar-footer-inner">
            <div className="avatar">PF</div>
            <div>
              <div className="sidebar-user-name">Pedro F.</div>
              <div className="sidebar-user-role">Proprietário</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="main-content">
        <header className="top-bar">
          <div className="page-title-wrap">
            {activeTab === 'dashboard' ? (
              <>
                <h1>{greeting}, Pedro 👋</h1>
                <p>Visão geral das suas finanças</p>
              </>
            ) : (
              <>
                <h1>Transações</h1>
                <p>Histórico e lançamentos</p>
              </>
            )}
          </div>

          <div className="top-bar-actions">
            <div className="search-wrap">
              <Search size={13} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar..."
                className="search-input"
              />
            </div>
            <button className="icon-btn" title="Notificações">
              <Bell size={14} />
            </button>
          </div>
        </header>

        {activeTab === 'dashboard'    && <Dashboard />}
        {activeTab === 'transactions' && <Transactions />}
      </main>
    </div>
  );
}

export default App;
