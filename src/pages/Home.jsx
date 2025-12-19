import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h2>Home Page</h2>

      <Link to="/user">User (No ID)</Link><br />
      <Link to="/user/3">User 3</Link><br />
      <Link to="/user/10">User 10</Link><br />
      <Link to="/user/10/posts">User 10 Posts</Link>
    </div>
  );
};

export default Home;
