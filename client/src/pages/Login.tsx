import { FormEvent, useState } from 'react';
import { useMutation } from '@apollo/client';
import { Link } from 'react-router-dom';
import { LOGIN } from '../utils/mutations';
import Auth from '../utils/auth.ts';

function Login() {
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const [login, { error }] = useMutation(LOGIN);

  const handleSubmit = async (e: FormEvent) => {
    console.log('login submit')
    e.preventDefault();
    try {
      const mutationResponse = await login({
        variables: { ...loginData },
      });
      console.log('mutationResponse', mutationResponse)
      const token = mutationResponse.data.login.token;
      console.log('token', token)
      Auth.login(token);
    } catch (e) {
      console.log(e);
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
              {error.message}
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