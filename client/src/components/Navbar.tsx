import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import auth from '../utils/auth';

const Navbar = () => {
  const [ loginCheck, setLoginCheck ] = useState(false);

  const checkLogin = () => {
    if(auth.loggedIn()) {
      setLoginCheck(true);
    }
  };

  useEffect(() => {
    console.log(loginCheck);
    checkLogin();
  }, [loginCheck])

  return (
    <div className='nav'>
      <div className='nav-title'>
        <Link to='/'><h2>Welcome</h2></Link>
      </div>
      <ul>
        {
          !loginCheck ? (
            <button type='button'>
              <Link to='/login'>Login</Link>
            </button>
          ) : (
            <button type='button' onClick={() => {
              auth.logout();
            }}>Logout</button>
          )
        }
      </ul>
    </div>
  )
}

export default Navbar;
