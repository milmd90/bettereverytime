import { useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_USER_BY_USERNAME } from '../utils/queries';

function Profile() {
  const { username } = useParams();
  const { data } = useQuery(GET_USER_BY_USERNAME, {
    variables: { username },
  });

  console.log(username, data)

  return (
    <div id='profile' className="container">
      <h2>Profile</h2>
      <div className='column'>
        <div className='item'>
          Features coming soon
        </div>
      </div>
    </div>
  );
}

export default Profile;
