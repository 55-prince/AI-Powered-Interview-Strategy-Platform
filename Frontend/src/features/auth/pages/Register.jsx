import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'   // import your useAuth hook

const Register = () => {
  const navigate = useNavigate();
  const { loading,handleRegister } = useAuth();      // get handleRegister from context

  // one state per input field
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await handleRegister({ username, email, password }); // call your API
      navigate('/login');                                   // redirect after success
    } catch (err) {
      setError(err.message || 'Registration failed');       // show error on screen
    }
  };

  if (loading) {
    return <main><h1>Loading........</h1></main>
  }

  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>

        {/* show error message if any */}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className='input-group'>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder='Enter username'
              value={username}
              onChange={(e) => setUsername(e.target.value)}  
            />
          </div>

          <div className='input-group'>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              placeholder='Enter email address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}     
            />
          </div>

          <div className='input-group'>
            <label htmlFor='password'>Password</label>
            <input
              type="password"
              name="password"
              placeholder='Enter password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}  
            />
          </div>

          <button className='button primary-button' type="submit">
            Register
          </button>
        </form>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </main>
  );
};

export default Register;