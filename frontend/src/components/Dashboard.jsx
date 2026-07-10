import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Plus,
  Trash2,
  TrendingUp,
  Receipt,
  CreditCard,
  Banknote,
  RefreshCw,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  getDeposits,
  getCreditExpenses,
  getDebitExpenses,
  deleteDeposit,
  deleteCreditExpense,
  deleteDebitExpense,
} from '../api';
import TransactionModal from './TransactionModal';
import CategoryModal from './CategoryModal';

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value || 0);

const TX_ICON = {
  DEPOSIT: <Banknote size={18} />,
  CREDIT:  <CreditCard size={18} />,
  DEBIT:   <Receipt size={18} />,
};

const TX_LABEL = {
  DEPOSIT: 'Depósito',
  CREDIT:  'Crédito',
  DEBIT:   'Débito',
};

function SkeletonRows() {
  return Array.from({ length: 5 }).map((_, i) => (
    <div key={i} className="skeleton-item">
      <div className="skeleton skeleton-icon" />
      <div className="skeleton-lines">
        <div className="skeleton skeleton-line" style={{ width: `${55 + (i % 3) * 15}%` }} />
        <div className="skeleton skeleton-line" style={{ width: '35%', height: '8px' }} />
      </div>
      <div className="skeleton skeleton-line" style={{ width: '80px', height: '14px' }} />
    </div>
  ));
}

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ balance: 0, income: 0, expense: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const fetchTransactions = async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const [deps, creds, debs] = await Promise.all([
        getDeposits().catch(() => []),
        getCreditExpenses().catch(() => []),
        getDebitExpenses().catch(() => []),
      ]);

      const all = [
        ...(deps || []).map((d) => ({ ...d, amount: parseFloat(d.amount), type: 'DEPOSIT' })),
        ...(creds || []).map((c) => ({ ...c, amount: parseFloat(c.amount), type: 'CREDIT' })),
        ...(debs || []).map((d) => ({ ...d, amount: parseFloat(d.amount), type: 'DEBIT' })),
      ].sort((a, b) => new Date(b.date) - new Date(a.date));

      const income  = (deps  || []).reduce((s, c) => s + parseFloat(c.amount), 0);
      const expense = (creds || []).reduce((s, c) => s + parseFloat(c.amount), 0)
                    + (debs  || []).reduce((s, c) => s + parseFloat(c.amount), 0);

      setTransactions(all);
      setSummary({ income, expense, balance: income - expense });
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchTransactions(); }, []);

  const handleDelete = async (id, type) => {
    if (!window.confirm('Deseja realmente apagar esta transação?')) return;
    try {
      if (type === 'DEPOSIT') await deleteDeposit(id);
      else if (type === 'CREDIT') await deleteCreditExpense(id);
      else if (type === 'DEBIT') await deleteDebitExpense(id);
      fetchTransactions();
    } catch (err) {
      console.error('Failed to delete:', err);
      alert('Erro ao excluir transação.');
    }
  };

  return (
    <>
      {/* ── Summary Cards ── */}
      <div className="summary-grid">
        {/* Balance */}
        <div className="summary-card card-balance">
          <div className="card-orb" />
          <div className="card-top">
            <span className="card-label">Saldo Atual</span>
            <div className="card-icon"><Wallet size={20} /></div>
          </div>
          <div className="card-amount">{formatCurrency(summary.balance)}</div>
          <div className="card-footer">
            <TrendingUp size={12} />
            <span>Atualizado agora</span>
          </div>
        </div>

        {/* Income */}
        <div className="summary-card card-income">
          <div className="card-orb" />
          <div className="card-top">
            <span className="card-label">Total Receitas</span>
            <div className="card-icon"><ArrowUpRight size={20} /></div>
          </div>
          <div className="card-amount">{formatCurrency(summary.income)}</div>
          <div className="card-footer">
            <span className="card-trend up">
              <ArrowUpRight size={11} /> Entrada
            </span>
          </div>
        </div>

        {/* Expense */}
        <div className="summary-card card-expense">
          <div className="card-orb" />
          <div className="card-top">
            <span className="card-label">Total Despesas</span>
            <div className="card-icon"><ArrowDownRight size={20} /></div>
          </div>
          <div className="card-amount">{formatCurrency(summary.expense)}</div>
          <div className="card-footer">
            <span className="card-trend down">
              <ArrowDownRight size={11} /> Saída
            </span>
          </div>
        </div>
      </div>

      {/* ── Transactions Panel ── */}
      <div className="transactions-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">Transações Recentes</div>
            <div className="panel-subtitle">
              {transactions.length > 0 ? `${transactions.length} transações` : 'Nenhuma transação'}
            </div>
          </div>

          <div className="panel-actions">
            <button
              className="btn btn-ghost btn-icon"
              onClick={() => fetchTransactions(true)}
              title="Atualizar"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              <RefreshCw size={15} className={refreshing ? 'spin' : ''} />
            </button>

            <button
              className="btn btn-ghost"
              onClick={() => setIsCategoryModalOpen(true)}
            >
              <Plus size={15} /> Categoria
            </button>

            <button
              className="btn btn-primary"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size={15} /> Transação
            </button>
          </div>
        </div>

        {/* List */}
        <div className="tx-list">
          {loading ? (
            <SkeletonRows />
          ) : transactions.length === 0 ? (
            <div className="state-center">
              <Receipt size={48} />
              <p>Nenhuma transação encontrada.<br />Adicione sua primeira transação!</p>
            </div>
          ) : (
            transactions.map((t) => (
              <div className="tx-item" key={t.id}>
                {/* Icon */}
                <div className={`tx-icon ${t.type.toLowerCase()}`}>
                  {TX_ICON[t.type]}
                </div>

                {/* Info */}
                <div className="tx-info">
                  <div className="tx-desc">
                    {t.description}
                    {t.parcels && (
                      <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.78rem', marginLeft: '6px' }}>
                        ({t.parcels}x)
                      </span>
                    )}
                  </div>
                  <div className="tx-meta">
                    <span className={`tx-badge ${t.type.toLowerCase()}`}>{TX_LABEL[t.type]}</span>
                    <span>·</span>
                    <span>{format(parseISO(t.date), "dd 'de' MMM, yyyy", { locale: ptBR })}</span>
                  </div>
                </div>

                {/* Amount */}
                <div className={`tx-amount ${t.type === 'DEPOSIT' ? 'positive' : 'negative'}`}>
                  {t.type === 'DEPOSIT' ? '+' : '−'} {formatCurrency(t.amount)}
                </div>

                {/* Delete */}
                <button
                  className="tx-delete"
                  onClick={() => handleDelete(t.id, t.type)}
                  title="Excluir"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchTransactions}
      />
      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
      />
    </>
  );
}
