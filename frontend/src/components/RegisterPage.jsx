import { useState } from 'react';
import { Wallet, Eye, EyeOff, UserPlus, Loader, CheckCircle, LogIn } from 'lucide-react';
import { authRegister } from '../api';

export default function RegisterPage({ onGoLogin }) {
  const [form, setForm]       = useState({ username: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]  = useState(false);
  const [error, setError]      = useState('');
  const [success, setSuccess]  = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.confirm) {
      setError('Preencha todos os campos.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('As senhas não coincidem.');
      return;
    }
    if (form.password.length < 4) {
      setError('A senha deve ter ao menos 4 caracteres.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await authRegister({ email: form.username, password: form.password });
      setSuccess(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data ||
        'Não foi possível criar a conta. Tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-orb auth-orb-3" />

        <div className="auth-card auth-card-success">
          <div className="auth-card-line" />
          <div className="auth-success-icon">
            <CheckCircle size={48} />
          </div>
          <div className="auth-heading" style={{ textAlign: 'center' }}>
            <h1 className="auth-title">Conta criada!</h1>
            <p className="auth-subtitle">
              Seu acesso ao <strong>eFinance</strong> está pronto.
            </p>
          </div>
          <button
            id="btn-go-login-success"
            type="button"
            className="btn btn-primary auth-submit-btn"
            onClick={onGoLogin}
          >
            <LogIn size={15} /> Ir para o Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />

      <div className="auth-card">
        <div className="auth-card-line" />

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-mark">
            <Wallet size={20} color="#fff" />
          </div>
          <div>
            <div className="auth-logo-title">eFinance</div>
            <div className="auth-logo-sub">Personal</div>
          </div>
        </div>

        {/* Heading */}
        <div className="auth-heading">
          <h1 className="auth-title">Criar conta</h1>
          <p className="auth-subtitle">Comece a controlar suas finanças hoje</p>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-username">Usuário</label>
            <input
              id="reg-username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="escolha um usuário"
              className="form-control auth-input"
              value={form.username}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">Senha</label>
            <div className="auth-pass-wrap">
              <input
                id="reg-password"
                name="password"
                type={showPass ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="••••••••"
                className="form-control auth-input"
                value={form.password}
                onChange={handleChange}
                disabled={loading}
              />
              <button
                type="button"
                className="auth-pass-toggle"
                onClick={() => setShowPass((v) => !v)}
                tabIndex={-1}
                aria-label="Mostrar senha"
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-confirm">Confirmar senha</label>
            <div className="auth-pass-wrap">
              <input
                id="reg-confirm"
                name="confirm"
                type={showPass ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="••••••••"
                className="form-control auth-input"
                value={form.confirm}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button
            id="btn-register"
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <><Loader size={15} className="spin" /> Criando...</>
            ) : (
              <><UserPlus size={15} /> Criar conta</>
            )}
          </button>
        </form>

        {/* Footer link */}
        <p className="auth-footer-text">
          Já tem conta?{' '}
          <button
            id="btn-go-login"
            type="button"
            className="auth-link"
            onClick={onGoLogin}
          >
            Entrar
          </button>
        </p>
      </div>
    </div>
  );
}
