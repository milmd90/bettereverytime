// import { useParams } from 'react-router-dom';
// import { useQuery } from '@apollo/client';
// import { GET_USER_BY_USERNAME } from '../utils/queries';

function UserPage() {
  // const { username } = useParams();
  // const { data } = useQuery(GET_USER_BY_USERNAME, {
  //   variables: { username },
  // });

  return (
    <div id='user-page' className="container">
      <h2> UserPage </h2>
      <div className='column'>
        <div className='item left'>
          Features coming soon
        </div>
      </div>
    </div>
  );
}

export default UserPage;
