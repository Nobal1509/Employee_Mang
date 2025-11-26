import { useContext, useEffect, useEffectEvent, useState } from "react";
import "./App.css";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/DashBoard/EmployeeDashboard";
import AdminDashnoard from "./components/DashBoard/AdminDashnoard";
// import { getLoocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from "./context/AuthProvider";

// localStorage.clear();
function App() {
  const [user, setUser] = useState(null);
  const [loggedInuser, setLoggedUser] = useState(null);
  const [userData ,setUserData] = useContext(AuthContext);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("logged in user");

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLoggedUser(userData.data);
    }
  }, []);

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      // setUser({ role: 'admin' });
      setUser('admin');
      localStorage.setItem("logged in user", JSON.stringify({ role: "admin" }));
    } else if (userData) {
      const employee = userData.find(
        (e) => e.email == email && e.password == password
      );
      if (employee) {
        setUser("employee");
        setLoggedUser(employee);
      }
      localStorage.setItem(
        "logged in user",
        JSON.stringify({ role: "employee", data: employee })
      );
    } else {
      alert("invalid");
    }
  };

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === "admin" && <AdminDashnoard changeUser={setUser} />}

      {user === "employee" && <EmployeeDashboard changeUser={setUser} data={loggedInuser} />}
    </>
  );
}

export default App;
