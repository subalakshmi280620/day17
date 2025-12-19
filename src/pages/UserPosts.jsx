import { useParams } from "react-router-dom";

const UserPosts = () => {
  const { id } = useParams();
  return <h3>Posts of User {id}</h3>;
};

export default UserPosts;
