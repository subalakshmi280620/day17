import { useParams, useNavigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

const User = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const userId = id ?? "1"; // default value

  // Validation
  if (id && isNaN(id)) {
    return <h3>❌ Invalid User ID</h3>;
  }

  // Fetch + cleanup
  useEffect(() => {
    let isMounted = true;

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        if (isMounted) setUser(data);
      });

    return () => {
      isMounted = false;
      setUser(null);
    };
  }, [userId]);

  return (
    <div>
      <h2>User Page</h2>
      <p>User ID: {userId}</p>

      {user && <p>Name: {user.name}</p>}

      <button onClick={() => navigate("/user/20")}>
        Go to User 20
      </button>

      {/* Nested route renders here */}
      <Outlet />
    </div>
  );
};

export default User;
