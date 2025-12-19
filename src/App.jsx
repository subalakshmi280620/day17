import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import User from "./pages/User";
import UserDetails from "./pages/Details";
import UserPosts from "./pages/UserPosts";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Optional parameter (v6 way) */}
        <Route path="/user" element={<User />} />
        <Route path="/user/:id" element={<User />}>

          {/* Nested route */}
          <Route path="posts" element={<UserPosts />} />

        </Route>

        {/* Multiple parameters */}
        <Route path="/user/:id/:name" element={<UserDetails />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
