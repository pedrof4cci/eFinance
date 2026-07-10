import { useState } from 'react';
import { Tag, X, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { createDepositType, createExpenseType } from '../api';

export default function CategoryModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [group, setGroup] = useState('DEPOSIT');
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (group === 'DEPOSIT') {
        await createDepositType({ type_name: name });
      } else {
        await createExpenseType({ type_name: name });
      }
      setName('');
      onClose();
    } catch (err) {
      console.error('Failed to create category:', err);
      alert('Erro ao criar categoria. Verifique o console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: '420px' }}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title">Nova Categoria</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Organize seus lançamentos
            </div>
          </div>
          <button className="modal-close" onClick={onClose} type="button">
            <X size={15} />
          </button>
        </div>

        {/* Segmented */}
        <div className="segmented">
          <button
            type="button"
            className={`segmented-btn${group === 'DEPOSIT' ? ' active income' : ''}`}
            onClick={() => setGroup('DEPOSIT')}
          >
            <ArrowUpRight size={16} /> Receita
          </button>
          <button
            type="button"
            className={`segmented-btn${group === 'EXPENSE' ? ' active expense' : ''}`}
            onClick={() => setGroup('EXPENSE')}
          >
            <ArrowDownRight size={16} /> Despesa
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Nome da Categoria</label>
            <div style={{ position: 'relative' }}>
              <Tag
                size={15}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                required
                type="text"
                className="form-control"
                placeholder="Ex: Alimentação, Salário..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ paddingLeft: '2.25rem' }}
              />
            </div>
          </div>

          <div className="divider" />

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancelar
            </button>
            <button
              type="submit"
              className={`btn ${group === 'DEPOSIT' ? 'btn-primary' : 'btn-danger'}`}
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Criar Categoria'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
