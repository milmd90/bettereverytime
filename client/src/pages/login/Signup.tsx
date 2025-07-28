import './login-signup.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import Auth from '../../utils/auth';
import { CREATE_USER } from '../../utils/mutations';

function Signup() {
  const [loginData, setLoginData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [createUser, { error }] = useMutation(CREATE_USER);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement >) => {
    event.preventDefault();
    try {
      const mutationResponse = await createUser({
        variables: { ...loginData },
      });
      const token = mutationResponse.data.createUser.token;
      Auth.login(token);
    } catch (error) {
      console.error('Failed to sign up', error);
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
      <form className='column center' onSubmit={handleSubmit}>
        <div className="column">
          <div className="item right">
            <label htmlFor="username">Username:</label>
            <input
              placeholder="username"
              name="username"
              type="username"
              id="username"
              onChange={handleChange}
            />
          </div>
          <div className="item right">
            <label htmlFor="pwd">Email:</label>
            <input
              placeholder="placeholder@email.com"
              name="email"
              type="email"
              id="email"
              onChange={handleChange}
            />
          </div>
          <div className="item right">
            <label htmlFor="pwd">Password:</label>
            <input
              placeholder="password"
              name="password"
              type="password"
              id="password"
              onChange={handleChange}
            />
          </div>
        </div>
        {error ? (
          <div className='item center'>
            <p className="error-message">
              {error.message}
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
