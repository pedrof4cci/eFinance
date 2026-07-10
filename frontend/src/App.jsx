import { useState } from 'react';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Settings,
  Bell,
  Search,
  Wallet,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import Dashboard from './components/Dashboard';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transações', icon: ArrowRightLeft },
  { id: 'settings', label: 'Configurações', icon: Settings },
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
        {/* Logo */}
        <div className="logo">
          <div className="logo-icon-wrap">
            <Wallet size={20} color="#fff" />
          </div>
          <div className="logo-wordmark">
            <span className="logo-title">eFinance</span>
            <span className="logo-sub">Personal</span>
          </div>
        </div>

        {/* Nav */}
        <span className="nav-section-label">Menu</span>
        <nav className="nav-menu">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              className={`nav-item${activeTab === id ? ' active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <span className="nav-item-icon"><Icon size={18} /></span>
              <span>{label}</span>
              {activeTab === id && <ChevronRight size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
            </a>
          ))}
        </nav>

        <div className="sidebar-spacer" />

        {/* User card at bottom */}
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
        {/* Top Bar */}
        <header className="top-bar">
          <div className="page-title-wrap">
            <h1>{greeting}, Pedro 👋</h1>
            <p>Aqui está um resumo das suas finanças</p>
          </div>

          <div className="top-bar-actions">
            <div className="search-wrap">
              <Search size={15} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar transações..."
                className="search-input"
              />
            </div>
            <button className="icon-btn" title="Notificações">
              <Bell size={17} />
            </button>
            <button className="icon-btn" title="Analytics">
              <TrendingUp size={17} />
            </button>
          </div>
        </header>

        {/* Pages */}
        {activeTab === 'dashboard' && <Dashboard />}

        {activeTab !== 'dashboard' && (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              color: 'var(--text-muted)',
              padding: '4rem',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <Settings size={40} style={{ opacity: 0.25 }} />
            <h2 style={{ color: 'var(--text-secondary)' }}>
              {NAV_ITEMS.find(n => n.id === activeTab)?.label}
            </h2>
            <p style={{ fontSize: '0.875rem' }}>Esta seção estará disponível em breve.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
