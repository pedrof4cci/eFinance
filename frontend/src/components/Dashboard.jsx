import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, PiggyBank } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { getDeposits, getCreditExpenses, getDebitExpenses, getSavings } from '../api';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const toDateStr = (d) => format(d, 'yyyy-MM-dd');

const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0);

/** Split formatted currency into [integer, cents] parts */
function splitBalance(value) {
  const formatted = fmt(value); // e.g. "R$\u00a01.234,56"
  // Find the last comma to split integer from cents
  const commaIdx = formatted.lastIndexOf(',');
  if (commaIdx === -1) return [formatted, '00'];
  return [formatted.slice(0, commaIdx), formatted.slice(commaIdx)]; // ["R$ 1.234", ",56"]
}

/** Build daily running balance data for the area chart */
function buildChartData(transactions, startDate, endDate) {
  const days = eachDayOfInterval({
    start: parseISO(startDate),
    end:   parseISO(endDate),
  });

  let running = 0;
  return days.map((day) => {
    const dayTxs = transactions.filter((t) => {
      try { return isSameDay(parseISO(t.date), day); } catch { return false; }
    });

    dayTxs.forEach((t) => {
      if (t.type === 'DEPOSIT') running += t.amount;
      else running -= t.amount; // CREDIT, DEBIT, SAVING all reduce wallet balance
    });

    return {
      day: format(day, 'dd/MM'),
      dayFull: format(day, "dd 'de' MMM", { locale: ptBR }),
      balance: parseFloat(running.toFixed(2)),
    };
  });
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--surface-3)',
      border: '1px solid var(--border-1)',
      borderRadius: 'var(--r-sm)',
      padding: '0.5rem 0.875rem',
      fontFamily: "'DM Mono', monospace",
      fontSize: '0.72rem',
      color: 'var(--text-0)',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{ color: 'var(--text-2)', marginBottom: '0.2rem' }}>
        {payload[0]?.payload?.dayFull}
      </div>
      <div style={{ color: 'var(--brand-light)', fontWeight: 600 }}>
        {fmt(payload[0]?.value)}
      </div>
    </div>
  );
}

// ─── Skeleton hero ────────────────────────────────────────────────────────────
function HeroSkeleton() {
  return (
    <div className="hero-section">
      <div className="hero-card" style={{ minHeight: 220 }}>
        <div className="hero-mesh" />
        <div className="skeleton" style={{ width: 90, height: 10, marginBottom: 20 }} />
        <div className="skeleton" style={{ width: 260, height: 56, marginBottom: 24, borderRadius: 'var(--r-md)' }} />
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div className="skeleton" style={{ width: 130, height: 34, borderRadius: 'var(--r-full)' }} />
          <div className="skeleton" style={{ width: 130, height: 34, borderRadius: 'var(--r-full)' }} />
        </div>
      </div>
      <div className="side-stats">
        {[0, 1, 2].map(i => (
          <div key={i} className="stat-card" style={{ flex: 1, minHeight: 100 }}>
            <div className="skeleton" style={{ width: 70, height: 8, marginBottom: 16 }} />
            <div className="skeleton" style={{ width: 120, height: 28, borderRadius: 'var(--r-sm)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Savings Card (Premium Vault) ─────────────────────────────────────────────
function SavingsCard({ totalSaved, monthSaved }) {
  return (
    <div className="savings-card" style={{ flex: 1 }}>
      <div className="savings-orb savings-orb-1" />
      
      <div className="savings-card-header" style={{ marginBottom: 'auto' }}>
        <div className="savings-card-icon" style={{ background: 'var(--surface-3)', border: '1px solid var(--border-0)', color: 'var(--text-0)' }}>
          <PiggyBank size={18} />
        </div>
        <div>
          <div className="savings-card-label" style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', color: 'var(--text-2)' }}>COFRE</div>
          <div className="savings-card-sub" style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--text-3)' }}>Patrimônio acumulado</div>
        </div>
      </div>

      <div className="savings-total" style={{ fontFamily: "'Lora', serif", fontSize: '3.2rem', margin: '2rem 0', color: 'var(--text-0)', lineHeight: 1, letterSpacing: '-0.04em' }}>
        {fmt(totalSaved)}
      </div>

      <div className="savings-divider" />

      <div className="savings-month-row">
        <div className="savings-month-label">
          <ArrowUpRight size={11} style={{ color: 'var(--text-1)' }} />
          Guardado este mês
        </div>
        <div className="savings-month-value" style={{ color: 'var(--text-0)' }}>{fmt(monthSaved)}</div>
      </div>

      {totalSaved > 0 && (
        <div className="savings-bar-wrap" style={{ background: 'var(--surface-3)', border: '1px solid var(--border-0)' }}>
          <div
            className="savings-bar-fill"
            style={{ width: `${Math.min(100, (monthSaved / totalSaved) * 100).toFixed(1)}%`, background: '#fff' }}
          />
        </div>
      )}
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const now     = new Date();
  const start   = toDateStr(startOfMonth(now));
  const end     = toDateStr(endOfMonth(now));
  const monthLbl = format(now, "MMMM 'de' yyyy", { locale: ptBR });

  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary]           = useState({ balance: 0, income: 0, expense: 0 });
  const [savings, setSavings]           = useState({ total: 0, month: 0 });
  const [chartData, setChartData]       = useState([]);
  const [loading, setLoading]           = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [deps, creds, debs, savs, allSavs] = await Promise.all([
          getDeposits(start, end).catch(() => []),
          getCreditExpenses(start, end).catch(() => []),
          getDebitExpenses(start, end).catch(() => []),
          getSavings(start, end).catch(() => []),
          // Fetch all savings without date filter to get total accumulated
          getSavings(undefined, undefined).catch(() => []),
        ]);

        // Guard: backend may return null or non-array on empty results
        const toArr = (v) => (Array.isArray(v) ? v : []);
        const depsArr   = toArr(deps);
        const credsArr  = toArr(creds);
        const debsArr   = toArr(debs);
        const savsArr   = toArr(savs);
        const allSavsArr = toArr(allSavs);

        const all = [
          ...depsArr.map(d  => ({ ...d, amount: parseFloat(d.amount),  type: 'DEPOSIT' })),
          ...credsArr.map(c => ({ ...c, amount: parseFloat(c.amount),  type: 'CREDIT' })),
          ...debsArr.map(d  => ({ ...d, amount: parseFloat(d.amount),  type: 'DEBIT' })),
          ...savsArr.map(s  => ({ ...s, amount: parseFloat(s.amount),  type: 'SAVING' })),
        ].sort((a, b) => new Date(a.date) - new Date(b.date)); // asc for running total

        const income     = depsArr.reduce((s, c)   => s + parseFloat(c.amount), 0);
        const expense    = credsArr.reduce((s, c)  => s + parseFloat(c.amount), 0)
                         + debsArr.reduce((s, c)   => s + parseFloat(c.amount), 0);
        const monthSaved = savsArr.reduce((s, c)   => s + parseFloat(c.amount), 0);
        const totalSaved = allSavsArr.reduce((s, c) => s + parseFloat(c.amount), 0);

        setSummary({ income, expense, balance: income - expense - monthSaved });
        setSavings({ total: totalSaved, month: monthSaved });
        setTransactions(all);
        setChartData(buildChartData(all, start, end));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const [intPart, centsPart] = splitBalance(summary.balance);
  const isPositive = summary.balance >= 0;

  // Pick only every N-th tick to avoid label crowding
  const tickInterval = Math.max(1, Math.floor(chartData.length / 8));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', paddingBottom: '2rem' }}>
      
      {/* ── Premium Top Grid ── */}
      {loading ? <HeroSkeleton /> : (
        <div className="dash-grid-top">
          {/* Total Balance */}
          <div className="premium-card">
            <div className="card-header">
              <span className="card-label">Saldo Atual</span>
              <div className="card-icon">
                <Wallet size={16} />
              </div>
            </div>
            <div className="balance-display" style={{ marginBottom: 0 }}>
              <span className="balance-currency" style={{ fontSize: '1.1rem', marginTop: '0.15rem' }}>R$</span>
              <span className="balance-integer" style={{ fontSize: '2.4rem', color: isPositive ? 'var(--text-0)' : 'var(--rose)' }}>
                {intPart.replace('R$', '').replace('\u00a0', '').trim()}
              </span>
              <span className="balance-cents" style={{ fontSize: '1.1rem' }}>{centsPart}</span>
            </div>
            <div className="card-trend" style={{ marginTop: 'auto' }}>
              <TrendingUp size={12} /> <span style={{ opacity: 0.6 }}>Atualizado agora</span>
            </div>
          </div>

          {/* Income */}
          <div className="premium-card">
            <div className="card-header">
              <span className="card-label">Receitas</span>
              <div className="card-icon income"><ArrowUpRight size={16} /></div>
            </div>
            <div className="card-amount income">{fmt(summary.income)}</div>
            <div className="card-trend">
              <ArrowUpRight size={12} color="var(--emerald)" /> <span style={{ color: 'var(--emerald)' }}>Entradas do mês</span>
            </div>
          </div>

          {/* Expense */}
          <div className="premium-card">
            <div className="card-header">
              <span className="card-label">Despesas</span>
              <div className="card-icon expense"><ArrowDownRight size={16} /></div>
            </div>
            <div className="card-amount expense">{fmt(summary.expense)}</div>
            <div className="card-trend">
              <ArrowDownRight size={12} color="var(--rose)" /> <span style={{ color: 'var(--rose)' }}>Saídas do mês</span>
            </div>
          </div>

          {/* Monthly Savings */}
          <div className="premium-card">
            <div className="card-header">
              <span className="card-label">Economia no Mês</span>
              <div className="card-icon" style={{ color: 'var(--text-0)', borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
                <PiggyBank size={16} />
              </div>
            </div>
            <div className="card-amount" style={{ color: 'var(--text-0)' }}>{fmt(savings.month)}</div>
            <div className="card-trend">
              <PiggyBank size={12} style={{ color: 'var(--text-1)' }} /> <span style={{ color: 'var(--text-1)' }}>Guardado {monthLbl.split(' ')[0]}</span>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Panel (Chart + Savings Vault) ── */}
      {!loading && (
        <div className="dash-grid-main">
          
          {/* Trend Chart */}
          <div className="chart-panel">
            <div className="chart-panel-header">
              <div>
                <div className="chart-panel-title">Evolução do Saldo</div>
                <div className="chart-panel-sub" style={{ textTransform: 'none', letterSpacing: 0 }}>Desempenho diário no mês atual</div>
              </div>
            </div>

            {chartData.length === 0 || chartData.every(d => d.balance === 0) ? (
              <div className="state-center" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.5, padding: '3rem' }}>
                <TrendingUp size={32} style={{ marginBottom: '1rem' }} />
                <p>Nenhuma transação para exibir.</p>
              </div>
            ) : (
              <div className="chart-area-wrapper" style={{ flex: 1, minHeight: 240, marginTop: '1.5rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                    <defs>
                      <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%"   stopColor="#ffffff" stopOpacity={0.15} />
                        <stop offset="80%"  stopColor="#ffffff" stopOpacity={0.02} />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} interval={tickInterval} />
                    <YAxis hide domain={['auto', 'auto']} />
                    <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'var(--border-1)', strokeWidth: 1 }} />
                    <Area type="monotone" dataKey="balance" stroke="#ffffff" strokeWidth={2} fill="url(#balanceGrad)" dot={false} activeDot={{ r: 4, fill: '#ffffff', stroke: 'var(--surface-2)', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Savings Vault Card */}
          <SavingsCard totalSaved={savings.total} monthSaved={savings.month} />

        </div>
      )}
    </div>
  );
}
