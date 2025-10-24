import { Link } from 'react-router-dom';

function ErrorPage() {
  return (
    <div id='no-match' className="container">
      <h2>Error</h2>
      <div className='item left'>
        <Link to='/'>
          Click to return home
        </Link>
      </div>
    </div>
  );
}

export default ErrorPage;
