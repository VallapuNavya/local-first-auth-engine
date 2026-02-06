// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Login() {
//   const { login } = useContext(AuthContext);

//   return (
//     <>
//       <h2>Login</h2>
//       <button onClick={() => login("Viewer")}>Login as Viewer</button>
//       <button onClick={() => login("Editor")}>Login as Editor</button>
//       <button onClick={() => login("Admin")}>Login as Admin</button>
//     </>
//   );
// }
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogin(role) {
    login(role);
    navigate("/dashboard"); // 👈 redirect after login
  }

  return (
    <>
      <h2>Login</h2>
      <button onClick={() => handleLogin("Viewer")}>Login as Viewer</button>
      <button onClick={() => handleLogin("Editor")}>Login as Editor</button>
      <button onClick={() => handleLogin("Admin")}>Login as Admin</button>
    </>
  );
}
