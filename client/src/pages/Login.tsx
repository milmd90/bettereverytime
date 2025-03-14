import { useState } from 'react';
import { Link } from 'react-router-dom';
// import Auth from '../utils/auth.tsx';

const error = undefined;

function Login() {
  const [formState, setFormState] = useState({ username: '', password: '' });

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement >) => {
    e.preventDefault();
    try {

      // Auth.login(token);
    } catch (e) {
      // console.log(e);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement >) => {
    const { name, value } = e.target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  return (
    <div id='login' className="container">
      <h2>Login</h2>
      <form className='column' onSubmit={handleFormSubmit}>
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