import axios from 'axios';

function AdminLogin({ onLogin, error }) {
    const handleSubmit = async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;
        await onLogin(username, password);
    };

    return (
        <div className="login-page">
            <div className="login-overlay" />
            <div className="login-box">
                <div className="login-header">
                    <div className="login-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                            stroke="#6b0f1a" strokeWidth="1.5">
                            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12z" />
                            <path d="M2.4 21.6c0-5.3 4.3-9.6 9.6-9.6s9.6 4.3 9.6 9.6" />
                        </svg>
                    </div>
                    <h2>Admin Portal</h2>
                    <p>University of Peradeniya IT Help Desk</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="login-field">
                        <label>Username</label>
                        <input name="username" type="text"
                            placeholder="Enter admin username" required />
                    </div>
                    <div className="login-field">
                        <label>Password</label>
                        <input name="password" type="password"
                            placeholder="Enter password" required />
                    </div>
                    {error && <div className="login-error">{error}</div>}
                    <button type="submit" className="login-btn">Sign In</button>
                </form>
                <p className="login-note">
                    This portal is restricted to IT administrators only.
                    Students please use the Student Support tab.
                </p>
            </div>
        </div>
    );
}

export default AdminLogin;