import { useState } from 'react';

function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup && password !== confirmPassword) {
  alert('Passwords do not match!');
  return;
}

    alert(
      isSignup
        ? 'Signup form submitted successfully!'
        : 'Login form submitted successfully!'
    );
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>🎓 Smart Admission</h2>

        <h3>{isSignup ? 'Create Account' : 'Welcome Back!'}</h3>

        <p>
          {isSignup
            ? 'Register your account'
            : 'Login to your account'}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <div className="password-field">
 <input
  type={showPassword ? 'text' : 'password'}
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
  minLength="6"
/>

  <span onClick={() => setShowPassword(!showPassword)}>
    {showPassword ? '🙈' : '👁️'}
  </span>
</div>
       {!isSignup && (
  <p
    className="forgot-password"
    onClick={() => alert('Please contact Smart Admission support to reset your password.')}
  >
    Forgot Password?
  </p>
)}
  <div className="password-field">
    <input
      type={showConfirmPassword ? 'text' : 'password'}
      placeholder="Confirm Password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      required
      minLength="6"
    />

    <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
      {showConfirmPassword ? '🙈' : '👁️'}
    </span>
  </div>

          <button type="submit">
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <p className="signup-text">
          {isSignup
            ? 'Already have an account?'
            : "Don't have an account?"}

          <span onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? ' Login' : ' Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;