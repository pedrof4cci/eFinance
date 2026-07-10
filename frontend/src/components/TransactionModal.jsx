import { useState, useEffect } from 'react';
import { Banknote, Receipt, CreditCard, X, ArrowUpRight, ArrowDownRight, PiggyBank, Pencil } from 'lucide-react';
import {
  getDepositTypes,
  getExpenseTypes,
  getSavingTypes,
  createDeposit,
  createCreditExpense,
  createDebitExpense,
  createSaving,
  updateDeposit,
  updateCreditExpense,
  updateDebitExpense,
  updateSaving,
} from '../api';

/**
 * TransactionModal — create or edit mode.
 *
 * Props:
 *   isOpen       boolean
 *   onClose      () => void
 *   onSuccess    () => void
 *   transaction  object | null   — when set, the modal operates in edit mode
 */
export default function TransactionModal({ isOpen, onClose, onSuccess, transaction = null }) {
  const isEdit = Boolean(transaction);

  const [loading, setLoading]           = useState(false);
  const [depositTypes, setDepositTypes] = useState([]);
  const [expenseTypes, setExpenseTypes] = useState([]);
  const [savingTypes,  setSavingTypes]  = useState([]);

  // Derive group and expenseMode from the transaction being edited (or defaults)
  const [group, setGroup]             = useState('DEPOSIT');
  const [expenseMode, setExpenseMode] = useState('DEBIT');
  const [formData, setFormData]       = useState(emptyForm());

  // ── Sync state when the modal opens or the transaction changes ───────────
  useEffect(() => {
    if (!isOpen) return;

    getDepositTypes().then(setDepositTypes).catch(console.error);
    getExpenseTypes().then(setExpenseTypes).catch(console.error);
    getSavingTypes().then(setSavingTypes).catch(console.error);

    if (isEdit && transaction) {
      const g = transaction.type === 'DEPOSIT' ? 'DEPOSIT'
              : transaction.type === 'SAVING'  ? 'SAVING'
              : 'EXPENSE';
      const m = transaction.type === 'CREDIT'  ? 'CREDIT'  : 'DEBIT';
      setGroup(g);
      setExpenseMode(m);
      setFormData({
        description: transaction.description ?? '',
        amount:      String(transaction.amount ?? '').replace('.', ','),
        date:        transaction.date ? transaction.date.slice(0, 10) : today(),
        typeId:      transaction.typeDepositId ?? transaction.typeExpenseId ?? transaction.typeEcoId ?? '',
        parcels:     transaction.parcels ?? 1,
      });
    } else {
      setGroup('DEPOSIT');
      setExpenseMode('DEBIT');
      setFormData(emptyForm());
    }
  }, [isOpen, transaction]);

  if (!isOpen) return null;

  const patch = (key, val) => setFormData(f => ({ ...f, [key]: val }));

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const basePayload = {
        amount: parseFloat(formData.amount.replace(',', '.')),
        date:   new Date(formData.date).toISOString(),
      };

      if (group === 'DEPOSIT') {
        const payload = { ...basePayload, description: formData.description, typeDepositId: formData.typeId };
        isEdit
          ? await updateDeposit(transaction.id, payload)
          : await createDeposit(payload);
      } else if (group === 'SAVING') {
        const payload = { ...basePayload, typeEcoId: formData.typeId };
        isEdit
          ? await updateSaving(transaction.id, payload)
          : await createSaving(payload);
      } else {
        const payload = { ...basePayload, description: formData.description, typeExpenseId: formData.typeId };
        if (expenseMode === 'CREDIT') {
          payload.parcels = parseInt(formData.parcels, 10);
          isEdit
            ? await updateCreditExpense(transaction.id, payload)
            : await createCreditExpense(payload);
        } else {
          isEdit
            ? await updateDebitExpense(transaction.id, payload)
            : await createDebitExpense(payload);
        }
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar transação.');
    } finally {
      setLoading(false);
    }
  };

  const typesToMap = group === 'DEPOSIT' ? depositTypes
                   : group === 'SAVING'  ? savingTypes
                   : expenseTypes;

  const submitBtnClass = group === 'DEPOSIT' ? 'btn-success'
                       : group === 'SAVING'  ? 'btn-saving'
                       : 'btn-danger';

  const submitLabel = loading ? 'Salvando...'
                    : isEdit  ? 'Salvar alterações'
                    : group === 'DEPOSIT' ? 'Registrar Receita'
                    : group === 'SAVING'  ? 'Guardar Economia'
                    : 'Registrar Despesa';

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">

        {/* ── Header ── */}
        <div className="modal-header">
          <div>
            <div className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {isEdit && <Pencil size={15} style={{ color: 'var(--text-2)' }} />}
              {isEdit ? 'Editar Transação' : 'Nova Transação'}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-2)', marginTop: '0.18rem' }}>
              {isEdit
                ? 'Altere os dados e salve'
                : 'Registre uma receita, despesa ou economia'}
            </div>
          </div>
          <button className="modal-close" onClick={onClose} type="button">
            <X size={13} />
          </button>
        </div>

        {/* ── Group — disabled in edit mode (tipo não pode mudar) ── */}
        <div className="segmented segmented-3" style={{ opacity: isEdit ? 0.5 : 1, pointerEvents: isEdit ? 'none' : 'auto' }}>
          <button
            type="button"
            className={`segmented-btn${group === 'DEPOSIT' ? ' active income' : ''}`}
            onClick={() => { setGroup('DEPOSIT'); patch('typeId', ''); }}
          >
            <ArrowUpRight size={14} /> Receita
          </button>
          <button
            type="button"
            className={`segmented-btn${group === 'EXPENSE' ? ' active expense' : ''}`}
            onClick={() => { setGroup('EXPENSE'); patch('typeId', ''); }}
          >
            <ArrowDownRight size={14} /> Despesa
          </button>
          <button
            type="button"
            className={`segmented-btn${group === 'SAVING' ? ' active saving' : ''}`}
            onClick={() => { setGroup('SAVING'); patch('typeId', ''); }}
          >
            <PiggyBank size={14} /> Economia
          </button>
        </div>

        {/* ── Expense mode — also locked in edit ── */}
        {group === 'EXPENSE' && (
          <div className="radio-group" style={{ opacity: isEdit ? 0.5 : 1, pointerEvents: isEdit ? 'none' : 'auto' }}>
            <label className="radio-option">
              <input type="radio" checked={expenseMode === 'DEBIT'} onChange={() => setExpenseMode('DEBIT')} />
              <Receipt size={13} style={{ color: 'var(--rose)' }} />
              Débito
            </label>
            <label className="radio-option">
              <input type="radio" checked={expenseMode === 'CREDIT'} onChange={() => setExpenseMode('CREDIT')} />
              <CreditCard size={13} style={{ color: 'var(--amber)' }} />
              Crédito
            </label>
          </div>
        )}

        {/* ── Saving hint ── */}
        {group === 'SAVING' && (
          <div className="saving-hint">
            <PiggyBank size={13} />
            <span>O valor sai da sua carteira e fica guardado na caixinha de economia.</span>
          </div>
        )}

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {group !== 'SAVING' && (
            <div className="form-group">
              <label className="form-label">Descrição</label>
              <input
                required type="text" className="form-control"
                placeholder="Ex: Salário, Netflix..."
                value={formData.description}
                onChange={e => patch('description', e.target.value)}
              />
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Valor (R$)</label>
              <input
                required type="text" inputMode="decimal"
                pattern="^[0-9]+([.,][0-9]{1,2})?$"
                title="Exemplo: 2440,45" placeholder="0,00"
                className="form-control"
                value={formData.amount}
                onChange={e => patch('amount', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Data</label>
              <input
                required type="date" className="form-control"
                value={formData.date}
                onChange={e => patch('date', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Categoria</label>
            <select
              required className="form-control"
              value={formData.typeId}
              onChange={e => patch('typeId', e.target.value)}
            >
              <option value="">Selecione uma categoria...</option>
              {typesToMap.map(t => (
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
                required type="number" min="1" placeholder="1"
                className="form-control"
                value={formData.parcels}
                onChange={e => patch('parcels', e.target.value)}
                readOnly={isEdit}
                style={{ opacity: isEdit ? 0.5 : 1 }}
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
              className={`btn ${submitBtnClass}`}
              disabled={loading}
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function today() { return new Date().toISOString().split('T')[0]; }
function emptyForm() {
  return { description: '', amount: '', date: today(), typeId: '', parcels: 1 };
}
