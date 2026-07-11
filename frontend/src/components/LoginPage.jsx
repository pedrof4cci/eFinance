import { useState } from 'react';
import { Wallet, Eye, EyeOff, LogIn, Loader } from 'lucide-react';
import { authLogin } from '../api';

export default function LoginPage({ onLogin, onGoRegister }) {
  const [form, setForm]       = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]  = useState(false);
  const [error, setError]      = useState('');

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Preencha todos os campos.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await authLogin({ email: form.username, password: form.password });
      onLogin(data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data ||
        'Usuário ou senha inválidos.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Animated background orbs */}
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />

      <div className="auth-card">
        {/* Top gradient line */}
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
          <h1 className="auth-title">Bem-vindo de volta</h1>
          <p className="auth-subtitle">Entre na sua conta para continuar</p>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="login-username">Usuário</label>
            <input
              id="login-username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="seu usuário"
              className="form-control auth-input"
              value={form.username}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">Senha</label>
            <div className="auth-pass-wrap">
              <input
                id="login-password"
                name="password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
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

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button
            id="btn-login"
            type="submit"
            className="btn btn-primary auth-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <><Loader size={15} className="spin" /> Entrando...</>
            ) : (
              <><LogIn size={15} /> Entrar</>
            )}
          </button>
        </form>

        {/* Footer link */}
        <p className="auth-footer-text">
          Não tem conta?{' '}
          <button
            id="btn-go-register"
            type="button"
            className="auth-link"
            onClick={onGoRegister}
          >
            Criar conta
          </button>
        </p>
      </div>
    </div>
  );
}
