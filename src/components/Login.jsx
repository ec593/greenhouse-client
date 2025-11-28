import { useState } from "react";
import { useAuth } from "../AuthContext";
import { login, register } from "../gateway";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const { setToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      let data;
      if (isRegistering) {
        data = await register(username, password);
        if (data.message == "User created") {
          setIsRegistering(false);
          setUsername("");
          setPassword("");
          return;
        }
      } else {
        data = await login(username, password);
        if (data.token) {
          setToken(data.token);
          return;
        }
      }
      setError(data.error || "Something went wrong");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: "300px", margin: "0 auto" }}>
      <h2>{isRegistering ? "Create Account" : "Login"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ display: "block", marginBottom: "8px", width: "100%" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", marginBottom: "8px", width: "100%" }}
        />
        <button type="submit" style={{ width: "100%" }}>
          {isRegistering ? "Register" : "Login"}
        </button>
      </form>
      <p style={{ marginTop: "10px", textAlign: "center" }}>
        {isRegistering ? (
          <>
            Already have an account?{" "}
            <button
              onClick={() => {
                setIsRegistering(false);
                setError("");
              }}
              style={{ textDecoration: "underline", border: "none", background: "none", cursor: "pointer" }}
            >
              Login
            </button>
          </>
        ) : (
          <>
            Don't have an account?{" "}
            <button
              onClick={() => {
                setIsRegistering(true);
                setError("");
              }}
              style={{ textDecoration: "underline", border: "none", background: "none", cursor: "pointer" }}
            >
              Create one
            </button>
          </>
        )}
      </p>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
    </div>
  );
}
