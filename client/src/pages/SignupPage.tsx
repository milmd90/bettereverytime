import { useState } from 'react';
import { Link } from 'react-router-dom';
// import Auth from '../utils/auth';

const error = undefined;

function Signup() {
  const [formState, setFormState] = useState({ username: '', password: '' });

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement >) => {
    event.preventDefault();
    try {
      // const mutationResponse = await createUser({
      //   variables: { ...formState },
      // });
      // const token = mutationResponse.data.createUser.token;
      // Auth.login(token);
    } catch (error) {
      // console.log(error);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement >) => {
    const { name, value } = event.target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  return (
    <div id='signup' className="container">
      <h2>Signup</h2>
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
