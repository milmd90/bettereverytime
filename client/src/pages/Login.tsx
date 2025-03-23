import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import Auth from '../utils/auth.ts';
import { login } from "../api/authAPI.tsx";

const error = undefined;

function Login() {
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const data = await login(loginData);
      Auth.login(data.token);
    } catch (err) {
      console.error('Failed to login', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement >) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value,
    });
  };

  return (
    <div id='login' className="container">
      <h2>Login</h2>
      <form className='column' onSubmit={handleSubmit}>
        <div className="item center">
          <label htmlFor="username">Username:</label>
          <input
            placeholder="username"
            type='text'
            name='username'
            value={loginData.username || ''}
            onChange={handleChange}
          />
        </div>
        <div className="item center">
          <label htmlFor="pwd">Password:</label>
          <input
            placeholder="password"
            type='password'
            name='password'
            value={loginData.password || ''}
            onChange={handleChange}
          />
        </div>
        {error ? (
          <div className='item center'>
            <p className="error-message">
              {error}
            </p>
          </div>
        ) : null}
        <div className='item center'>
          <button className='' type="submit">Submit</button>
        </div>
        <div className='item center'>
          <Link to="/signup">Go to Signup</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;