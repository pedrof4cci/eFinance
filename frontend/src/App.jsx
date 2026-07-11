import { useState } from 'react';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Bell,
  Search,
  Wallet,
  ChevronRight,
  LogOut,
  PiggyBank
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import SavingsPage from './components/SavingsPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',   icon: LayoutDashboard },
  { id: 'savings',      label: 'Cofres',      icon: PiggyBank },
  { id: 'transactions', label: 'Transações',  icon: ArrowRightLeft },
];

function App() {
  const [activeTab,  setActiveTab]  = useState('dashboard');
  const [authPage,   setAuthPage]   = useState('login');   // 'login' | 'register'
  const [user,       setUser]       = useState(null);      // null = not logged in

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  })();

  // ── Auth handlers ──
  const handleLogin    = (userData) => setUser(userData);
  const handleLogout   = () => { setUser(null); setAuthPage('login'); setActiveTab('dashboard'); };

  // ── Initials helper ──
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
  };

  // ── Auth screens ──
  if (!user) {
    return authPage === 'login' ? (
      <LoginPage
        onLogin={handleLogin}
        onGoRegister={() => setAuthPage('register')}
      />
    ) : (
      <RegisterPage
        onGoLogin={() => setAuthPage('login')}
      />
    );
  }

  // ── Main App ──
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
            <div className="avatar">{getInitials(user?.email)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="sidebar-user-name">{user?.email ?? 'Usuário'}</div>
              <div className="sidebar-user-role">Proprietário</div>
            </div>
            <button
              className="icon-btn"
              title="Sair"
              onClick={handleLogout}
              style={{ marginLeft: 'auto', flexShrink: 0 }}
            >
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="main-content">
        <header className="top-bar">
          <div className="page-title-wrap">
            {activeTab === 'dashboard' ? (
              <>
                <h1>{greeting}, {user?.email ?? 'usuário'} 👋</h1>
                <p>Visão geral das suas finanças</p>
              </>
            ) : activeTab === 'savings' ? (
              <>
                <h1>Cofres</h1>
                <p>Gestão das suas economias por categoria</p>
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
        {activeTab === 'savings'      && <SavingsPage />}
        {activeTab === 'transactions' && <Transactions />}
      </main>
    </div>
  );
}

export default App;
