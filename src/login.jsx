import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArrowRight, Heart } from 'lucide-react';
import '../App.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate('/community');
  };

  return (
    <main className="join-page">
      <header className="join-header">
        <Link to="/" className="join-brand">
          <span>✿</span> beyond
        </Link>
        <p className="join-header-note">A little space to belong ♡</p>
      </header>

      <div className="join-main">
        <div className="join-intro">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>It's lovely to see <span>you.</span></h1>
          <p>Come back to your little corner of Beyond.</p>
        </div>

        <section className="join-card">
          <form onSubmit={handleLogin} className="step-content">
            <div className="step-heading">
              <span className="step-doodle">♡</span>
              <h2>Log in</h2>
              <p>Enter your account details below.</p>
            </div>

            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                required
              />
            </div>

            {error && <p className="join-error">{error}</p>}

            <div className="join-card-footer">
              <Link to="/join" className="back-button">
                Create account
              </Link>

              <button
                type="submit"
                className="next-button"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Log in'}
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </section>
      </div>

      <footer className="join-footer">
        Made with care, for everyone who finds their way here. ♡
      </footer>
    </main>
  );
}

export default Login;