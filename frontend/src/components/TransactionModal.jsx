import { useState, useEffect } from 'react';
import { Banknote, Receipt, CreditCard, X, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  getDepositTypes,
  getExpenseTypes,
  createDeposit,
  createCreditExpense,
  createDebitExpense,
} from '../api';

export default function TransactionModal({ isOpen, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [depositTypes, setDepositTypes] = useState([]);
  const [expenseTypes, setExpenseTypes] = useState([]);
  const [group, setGroup] = useState('DEPOSIT');       // DEPOSIT | EXPENSE
  const [expenseMode, setExpenseMode] = useState('DEBIT'); // DEBIT | CREDIT
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    typeId: '',
    parcels: 1,
  });

  useEffect(() => {
    if (isOpen) {
      getDepositTypes().then(setDepositTypes).catch(console.error);
      getExpenseTypes().then(setExpenseTypes).catch(console.error);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const patch = (key, val) => setFormData((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        description: formData.description,
        amount: parseFloat(formData.amount.replace(',', '.')),
        date: new Date(formData.date).toISOString(),
      };
      if (group === 'DEPOSIT') {
        payload.typeDepositId = formData.typeId;
        await createDeposit(payload);
      } else {
        payload.typeExpenseId = formData.typeId;
        if (expenseMode === 'CREDIT') {
          payload.parcels = parseInt(formData.parcels, 10);
          await createCreditExpense(payload);
        } else {
          await createDebitExpense(payload);
        }
      }
      onSuccess();
      onClose();
      setFormData({ description: '', amount: '', date: new Date().toISOString().split('T')[0], typeId: '', parcels: 1 });
    } catch (err) {
      console.error('Failed to create transaction:', err);
      alert('Erro ao criar transação.');
    } finally {
      setLoading(false);
    }
  };

  const typesToMap = group === 'DEPOSIT' ? depositTypes : expenseTypes;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-title">Nova Transação</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Registre uma receita ou despesa
            </div>
          </div>
          <button className="modal-close" onClick={onClose} type="button">
            <X size={15} />
          </button>
        </div>

        {/* Group Segmented */}
        <div className="segmented">
          <button
            type="button"
            className={`segmented-btn${group === 'DEPOSIT' ? ' active income' : ''}`}
            onClick={() => { setGroup('DEPOSIT'); patch('typeId', ''); }}
          >
            <ArrowUpRight size={16} /> Receita
          </button>
          <button
            type="button"
            className={`segmented-btn${group === 'EXPENSE' ? ' active expense' : ''}`}
            onClick={() => { setGroup('EXPENSE'); patch('typeId', ''); }}
          >
            <ArrowDownRight size={16} /> Despesa
          </button>
        </div>

        {/* Expense mode radio */}
        {group === 'EXPENSE' && (
          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                checked={expenseMode === 'DEBIT'}
                onChange={() => setExpenseMode('DEBIT')}
              />
              <Receipt size={14} style={{ color: 'var(--danger)' }} />
              Débito
            </label>
            <label className="radio-option">
              <input
                type="radio"
                checked={expenseMode === 'CREDIT'}
                onChange={() => setExpenseMode('CREDIT')}
              />
              <CreditCard size={14} style={{ color: 'var(--brand-light)' }} />
              Crédito
            </label>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Descrição</label>
            <input
              required
              type="text"
              className="form-control"
              placeholder="Ex: Salário, Netflix..."
              value={formData.description}
              onChange={(e) => patch('description', e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Valor (R$)</label>
              <input
                required
                type="text"
                inputMode="decimal"
                pattern="^[0-9]+([.,][0-9]{1,2})?$"
                title="Exemplo: 2440,45"
                placeholder="0,00"
                className="form-control"
                value={formData.amount}
                onChange={(e) => patch('amount', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Data</label>
              <input
                required
                type="date"
                className="form-control"
                value={formData.date}
                onChange={(e) => patch('date', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Categoria</label>
            <select
              required
              className="form-control"
              value={formData.typeId}
              onChange={(e) => patch('typeId', e.target.value)}
            >
              <option value="">Selecione uma categoria...</option>
              {typesToMap.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.description || t.type_name || t.typeName || t.name || t.id}
                </option>
              ))}
            </select>
          </div>

          {group === 'EXPENSE' && expenseMode === 'CREDIT' && (
            <div className="form-group">
              <label className="form-label">Parcelas</label>
              <input
                required
                type="number"
                min="1"
                placeholder="1"
                className="form-control"
                value={formData.parcels}
                onChange={(e) => patch('parcels', e.target.value)}
              />
            </div>
          )}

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
              {loading ? 'Salvando...' : group === 'DEPOSIT' ? 'Registrar Receita' : 'Registrar Despesa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
