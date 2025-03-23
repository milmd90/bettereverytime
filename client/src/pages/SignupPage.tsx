import { useState } from 'react';
import { Link } from 'react-router-dom';
import Auth from '../utils/auth';
import { signUp } from "../api/authAPI.tsx";

const error = undefined;

function Signup() {
  const [loginData, setLoginData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement >) => {
    event.preventDefault();
    try {
      const data = await signUp(loginData);
      Auth.login(data.token);
    } catch (error) {
      console.error('Failed to sign up', err);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement >) => {
    const { name, value } = event.target;
    setLoginData({
      ...loginData,
      [name]: value,
    });
  };

  return (
    <div id='signup' className="container">
      <h2>Signup</h2>
      <form className='column' onSubmit={handleSubmit}>
        <div className="item center">
          <label htmlFor="username">Username:</label>
          <input
            placeholder="username"
            name="username"
            type="username"
            id="username"
            onChange={handleChange}
          />
        </div>
        <div className="item center">
          <label htmlFor="pwd">Email:</label>
          <input
            placeholder="placeholder@email.com"
            name="email"
            type="email"
            id="email"
            onChange={handleChange}
          />
        </div>
        <div className="item center">
          <label htmlFor="pwd">Password:</label>
          <input
            placeholder="password"
            name="password"
            type="password"
            id="password"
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
          <button type="submit">Submit</button>
        </div>
        <div className='item center'>
          <Link to="/login" >
            Go to Login
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;
