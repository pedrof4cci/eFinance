import { useState, useEffect, useCallback } from 'react';
import {
  Receipt,
  CreditCard,
  Banknote,
  PiggyBank,
  Plus,
  Trash2,
  Pencil,
  RefreshCw,
  CalendarDays,
} from 'lucide-react';
import { format, parseISO, startOfMonth, endOfMonth } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  getDeposits,
  getCreditExpenses,
  getDebitExpenses,
  getSavings,
  deleteDeposit,
  deleteCreditExpense,
  deleteDebitExpense,
  deleteSaving,
} from '../api';
import TransactionModal from './TransactionModal';
import CategoryModal from './CategoryModal';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0);

const toDateStr = (d) => format(d, 'yyyy-MM-dd');

const thisMonthRange = () => {
  const now = new Date();
  return { start: toDateStr(startOfMonth(now)), end: toDateStr(endOfMonth(now)) };
};

const TX_ICON = {
  DEPOSIT: <Banknote size={15} />,
  CREDIT:  <CreditCard size={15} />,
  DEBIT:   <Receipt size={15} />,
  SAVING:  <PiggyBank size={15} />,
};

const TX_LABEL = {
  DEPOSIT: 'Depósito',
  CREDIT:  'Crédito',
  DEBIT:   'Débito',
  SAVING:  'Economia',
};

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonRows() {
  return Array.from({ length: 7 }).map((_, i) => (
    <div key={i} className="skeleton-item">
      <div className="skeleton skeleton-icon" />
      <div className="skeleton-lines">
        <div className="skeleton skeleton-line" style={{ width: `${48 + (i % 3) * 16}%` }} />
        <div className="skeleton skeleton-line" style={{ width: '28%', height: '7px' }} />
      </div>
      <div className="skeleton skeleton-line" style={{ width: '70px', height: '11px' }} />
    </div>
  ));
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Transactions() {
  const defaultRange = thisMonthRange();

  const [startDate, setStartDate] = useState(defaultRange.start);
  const [endDate,   setEndDate]   = useState(defaultRange.end);

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [refreshing, setRefreshing]     = useState(false);

  const [isModalOpen,         setIsModalOpen]         = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingTx,           setEditingTx]           = useState(null);

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchTransactions = useCallback(async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const [deps, creds, debs, savs] = await Promise.all([
        getDeposits(startDate, endDate).catch(() => []),
        getCreditExpenses(startDate, endDate).catch(() => []),
        getDebitExpenses(startDate, endDate).catch(() => []),
        getSavings(startDate, endDate).catch(() => []),
      ]);

      const toArr = (v) => (Array.isArray(v) ? v : []);

      const all = [
        ...toArr(deps).map(d  => ({ ...d, amount: parseFloat(d.amount), type: 'DEPOSIT' })),
        ...toArr(creds).map(c => ({ ...c, amount: parseFloat(c.amount), type: 'CREDIT' })),
        ...toArr(debs).map(d  => ({ ...d, amount: parseFloat(d.amount), type: 'DEBIT' })),
        ...toArr(savs).map(s  => ({ ...s, amount: parseFloat(s.amount), type: 'SAVING' })),
      ].sort((a, b) => new Date(b.date) - new Date(a.date));

      setTransactions(all);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [startDate, endDate]);

  useEffect(() => { fetchTransactions(); }, [fetchTransactions]);

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async (id, type) => {
    if (!window.confirm('Deseja realmente apagar esta transação?')) return;
    try {
      if (type === 'DEPOSIT') await deleteDeposit(id);
      else if (type === 'CREDIT') await deleteCreditExpense(id);
      else if (type === 'DEBIT')  await deleteDebitExpense(id);
      else if (type === 'SAVING') await deleteSaving(id);
      fetchTransactions();
    } catch (err) {
      console.error(err);
      alert('Erro ao excluir transação.');
    }
  };

  // ── Edit ──────────────────────────────────────────────────────────────────
  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingTx(null);
  };

  const isThisMonth = (() => {
    const r = thisMonthRange();
    return startDate === r.start && endDate === r.end;
  })();

  return (
    <>
      {/* ── Filter Bar ── */}
      <div className="filter-bar">
        <CalendarDays size={13} style={{ color: 'var(--text-2)', flexShrink: 0 }} />
        <span className="filter-label">Período</span>

        <div className="filter-inputs">
          <input
            type="date"
            className="filter-date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span className="filter-sep">→</span>
          <input
            type="date"
            className="filter-date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className="filter-actions">
          <button
            className={`filter-pill${isThisMonth ? ' active' : ''}`}
            onClick={() => {
              const r = thisMonthRange();
              setStartDate(r.start);
              setEndDate(r.end);
            }}
          >
            Este mês
          </button>
        </div>
      </div>

      {/* ── Transactions Panel ── */}
      <div className="transactions-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">Lançamentos</div>
            <div className="panel-subtitle">
              {loading
                ? 'Carregando...'
                : transactions.length > 0
                  ? `${transactions.length} transações no período`
                  : 'Nenhuma transação no período'
              }
            </div>
          </div>

          <div className="panel-actions">
            <button
              className="btn btn-ghost btn-icon"
              onClick={() => fetchTransactions(true)}
              title="Atualizar"
            >
              <RefreshCw size={13} className={refreshing ? 'spin' : ''} />
            </button>

            <button className="btn btn-ghost" onClick={() => setIsCategoryModalOpen(true)}>
              <Plus size={13} /> Categoria
            </button>

            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              <Plus size={13} /> Transação
            </button>
          </div>
        </div>

        <div className="tx-list">
          {loading ? (
            <SkeletonRows />
          ) : transactions.length === 0 ? (
            <div className="state-center">
              <Receipt size={42} />
              <p>
                Nenhuma transação no período.<br />
                Ajuste o filtro ou adicione um lançamento.
              </p>
            </div>
          ) : (
            transactions.map((t) => (
              <div className="tx-item" key={t.id}>
                <div className={`tx-icon ${t.type.toLowerCase()}`}>
                  {TX_ICON[t.type]}
                </div>

                <div className="tx-info">
                  <div className="tx-desc">
                    {t.description}
                    {t.parcels && (
                      <span style={{
                        fontWeight: 400,
                        color: 'var(--text-2)',
                        fontSize: '0.7rem',
                        marginLeft: '6px',
                      }}>
                        {t.parcels}×
                      </span>
                    )}
                  </div>
                  <div className="tx-meta">
                    <span className={`tx-badge ${t.type.toLowerCase()}`}>
                      {TX_LABEL[t.type]}
                    </span>
                    <span>·</span>
                    <span>{format(parseISO(t.date), "dd/MM/yyyy", { locale: ptBR })}</span>
                  </div>
                </div>

                <div className={`tx-amount ${t.type === 'DEPOSIT' ? 'positive' : t.type === 'SAVING' ? 'saving' : 'negative'}`}>
                  {t.type === 'DEPOSIT' ? '+' : t.type === 'SAVING' ? '🐷' : '−'} {fmt(t.amount)}
                </div>

                <div className="tx-row-actions">
                  <button
                    className="tx-action-btn"
                    onClick={() => handleEdit(t)}
                    title="Editar"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    className="tx-action-btn danger"
                    onClick={() => handleDelete(t.id, t.type)}
                    title="Excluir"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSuccess={fetchTransactions}
        transaction={editingTx}
      />
      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
      />
    </>
  );
}
