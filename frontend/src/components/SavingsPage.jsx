import { useState, useEffect } from 'react';
import { PiggyBank, ArrowUpRight, TrendingUp } from 'lucide-react';
import { getSavings } from '../api';

const fmt = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v || 0);

export default function SavingsPage() {
  const [savings, setSavings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const savs = await getSavings(); // Fetch all without date filters
        setSavings(Array.isArray(savs) ? savs : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Agrupando por categoria (type_name)
  const grouped = savings.reduce((acc, curr) => {
    const typeName = curr.typeEconomia?.type_name || 'Cofre Geral';
    if (!acc[typeName]) acc[typeName] = { total: 0, items: [] };
    acc[typeName].total += parseFloat(curr.amount);
    acc[typeName].items.push(curr);
    return acc;
  }, {});

  const totalGeral = Object.values(grouped).reduce((sum, cat) => sum + cat.total, 0);

  if (loading) return <div className="state-center"><p>Acessando seus cofres...</p></div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', width: '100%', paddingBottom: '2rem' }}>
      
      {/* ── Header Premium ── */}
      <div className="premium-card" style={{ padding: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="card-label">Patrimônio Total Guardado</div>
          <div style={{ fontFamily: "'Lora', serif", fontSize: '3.6rem', fontWeight: 800, color: 'var(--text-0)', lineHeight: 1, marginTop: '0.5rem', letterSpacing: '-0.04em' }}>
            {fmt(totalGeral)}
          </div>
        </div>
        <div className="card-icon" style={{ width: 80, height: 80, color: 'var(--text-0)', background: 'var(--surface-3)', borderRadius: 'var(--r-lg)' }}>
          <PiggyBank size={36} />
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.25rem', fontFamily: "'Lora', serif", color: 'var(--text-1)', marginBottom: '1.5rem', fontWeight: 600 }}>Seus Cofres por Categoria</h2>
        
        {/* ── Grid de Cofres ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {Object.entries(grouped).length === 0 ? (
            <p style={{ color: 'var(--text-3)', fontFamily: "'Inter', sans-serif" }}>Você ainda não possui economias guardadas.</p>
          ) : (
            Object.entries(grouped).map(([category, data], idx) => (
              <div key={category} className="savings-card" style={{ flex: 1, minHeight: 220 }}>
                {/* Randomize orb position just for aesthetics */}
                <div className={`savings-orb savings-orb-${(idx % 2) + 1}`} style={{ top: idx % 2 === 0 ? '-60px' : 'auto', bottom: idx % 2 !== 0 ? '-60px' : 'auto' }} />
                
                <div className="savings-card-header" style={{ marginBottom: 'auto' }}>
                  <div className="savings-card-icon" style={{ background: 'var(--surface-3)', border: '1px solid var(--border-0)', color: 'var(--text-0)' }}>
                    <TrendingUp size={18} />
                  </div>
                  <div>
                    <div className="savings-card-label" style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', color: 'var(--text-2)', textTransform: 'uppercase' }}>COFRE</div>
                    <div className="savings-card-sub" style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--text-0)', fontWeight: 500 }}>{category}</div>
                  </div>
                </div>

                <div className="savings-total" style={{ fontFamily: "'Lora', serif", fontSize: '2.6rem', margin: '2rem 0', color: 'var(--text-0)', lineHeight: 1, letterSpacing: '-0.04em' }}>
                  {fmt(data.total)}
                </div>

                <div className="savings-divider" />

                <div className="savings-month-row">
                  <div className="savings-month-label">
                    <ArrowUpRight size={11} style={{ color: 'var(--text-1)' }} />
                    Total de Depósitos
                  </div>
                  <div className="savings-month-value" style={{ color: 'var(--text-0)' }}>{data.items.length}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
