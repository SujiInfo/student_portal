import { useNavigate } from "react-router-dom";

function Login({ setRole }) {

  const navigate = useNavigate();

  const handleStudentLogin = () => {
    setRole("student");
    navigate("/dashboard");
  };

  const handleAdminLogin = () => {
    setRole("admin");
    navigate("/admin");
  };

  return (
    <div>
      <h2>Login Page</h2>

      <button onClick={handleStudentLogin}>
        Login as Student
      </button>

      <button onClick={handleAdminLogin}>
        Login as Admin
      </button>
    </div>
  );
}

export default Login;