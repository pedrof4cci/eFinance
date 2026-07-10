import { useState } from 'react';
import { Tag, X, ArrowUpRight, ArrowDownRight, PiggyBank } from 'lucide-react';
import { createDepositType, createExpenseType, createSavingType } from '../api';

export default function CategoryModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [group, setGroup]     = useState('DEPOSIT');
  const [name, setName]       = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (group === 'DEPOSIT') await createDepositType({ type_name: name });
      else if (group === 'EXPENSE') await createExpenseType({ type_name: name });
      else await createSavingType({ type_name: name });
      setName('');
      onClose();
    } catch (err) {
      console.error(err);
      alert('Erro ao criar categoria. Verifique o console.');
    } finally {
      setLoading(false);
    }
  };

  const btnClass = group === 'DEPOSIT' ? 'btn-success' : group === 'EXPENSE' ? 'btn-danger' : 'btn-saving';

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: '400px' }}>
        <div className="modal-header">
          <div>
            <div className="modal-title">Nova Categoria</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-2)', marginTop: '0.18rem' }}>
              Organize seus lançamentos
            </div>
          </div>
          <button className="modal-close" onClick={onClose} type="button">
            <X size={13} />
          </button>
        </div>

        <div className="segmented segmented-3">
          <button
            type="button"
            className={`segmented-btn${group === 'DEPOSIT' ? ' active income' : ''}`}
            onClick={() => setGroup('DEPOSIT')}
          >
            <ArrowUpRight size={14} /> Receita
          </button>
          <button
            type="button"
            className={`segmented-btn${group === 'EXPENSE' ? ' active expense' : ''}`}
            onClick={() => setGroup('EXPENSE')}
          >
            <ArrowDownRight size={14} /> Despesa
          </button>
          <button
            type="button"
            className={`segmented-btn${group === 'SAVING' ? ' active saving' : ''}`}
            onClick={() => setGroup('SAVING')}
          >
            <PiggyBank size={14} /> Economia
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Nome da Categoria</label>
            <div style={{ position: 'relative' }}>
              <Tag
                size={13}
                style={{
                  position: 'absolute', left: '11px', top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-2)', pointerEvents: 'none',
                }}
              />
              <input
                required type="text" className="form-control"
                placeholder="Ex: Viagem, Reserva de emergência..."
                value={name}
                onChange={e => setName(e.target.value)}
                style={{ paddingLeft: '2.1rem' }}
              />
            </div>
          </div>

          <div className="divider" />

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className={`btn ${btnClass}`} disabled={loading}>
              {loading ? 'Salvando...' : 'Criar Categoria'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
