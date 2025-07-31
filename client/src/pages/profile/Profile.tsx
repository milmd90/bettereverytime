import './profile.css';
import { useQuery } from '@apollo/client';
import Auth from '../..//utils/auth';
import { GET_PROFILE } from '../../utils/queries';

function Profile() {
  if (!Auth.loggedIn()) {
    window.location.assign('/login');
  }
  const { loading, data } = useQuery(GET_PROFILE);

  if (loading) {
    return <div>Loading...</div>;
  }

  // const username = Auth.loggedIn() ? Auth.getProfile().data.username : '';
  const username = data.profile.username

  return (
    <div id='profile' className="page">
      <h2> {`${username}'s Profile`} </h2>
      <div className='column'>
        <div className='item left'>
          Features coming soon
        </div>
      </div>
    </div>
  );
}

export default Profile;
