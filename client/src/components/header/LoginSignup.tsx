import { Link } from 'react-router-dom';
import Auth from '../../utils/auth';

const LoginSignup = () => {
  const logout = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    Auth.logout();
  };

  const username = Auth.loggedIn() ? Auth.getProfile().data.username : '';

  return (
    <div id="login-signup">
      {Auth.loggedIn() ? (
        <>
          <Link className="profile" to={`/profile`}>
          {`${username}'s`} Profile 
          </Link>
          <button className="logout" onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link className="login" to="/login">
            Login
          </Link>
          <Link className="signup" to="/signup">
            Signup
          </Link>
        </>
      )}
    </div>
  );
};

export default LoginSignup;
