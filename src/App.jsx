import { useAuth } from "./AuthContext";
import Login from "./components/Login";
import Data from "./components/Data";
import Alerts from "./components/Alerts";

function App() {
  const { token } = useAuth();

  if (!token) return <Login />;

  return (
    <div>
      <h1>Smart Greenhouse</h1>
      <Data />
      <Alerts />
    </div>
  );
}

export default App;
