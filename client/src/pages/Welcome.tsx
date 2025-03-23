import { useState, useLayoutEffect } from 'react';

import ErrorPage from './ErrorPage';

import auth from '../utils/auth';

const Welcome = () => {
  const [error, _setError] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const checkLogin = () => {
    if(auth.loggedIn()) {
      setLoggedIn(true);
    }
  };

  useLayoutEffect(() => {
    checkLogin();
  }, []);


  if (error) {
    return <ErrorPage />;
  }

  return (
    <>
    {
      !loggedIn ? (
        <h1>
          Login please
        </h1>
      ) : (
        <h1>
          Hewwo you!
        </h1>
      )
    }
    </>
  );
};

export default Welcome;
