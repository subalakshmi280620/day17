import { useParams } from "react-router-dom";

const UserDetails = () => {
  const { id, name } = useParams();

  return (
    <div>
      <h2>User Details Page</h2>
      <p>User ID: {id}</p>
      <p>User Name: {name}</p>
    </div>
  );
};

export default UserDetails;
