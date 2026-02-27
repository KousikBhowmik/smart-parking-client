import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddCar from "./components/AddCar";
import AdminPage from "./pages/AdminPage";
import UserPage from "./pages/UserPage";
import PageNotFoud from "./pages/PageNotFoud";
import Menu from "./components/Menu";
import AddUser from "./components/AddUser";
import RemoveCar from "./components/RemoveCar";
import ParkCar from "./components/ParkCar";
import { getUser } from "./utlis";

function App() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [connected, setConnected] = useState(false);
  const [user, setUser] = useState(null);
  const [slots, setSlots] = useState([]);

  const [flag, setFlag] = useState(false);

  async function loadSlots() {
    const res = await window.api.getAvailableSlots();
    if (res.success) {
      setSlots(res.slots);
    }
  }

  async function refrash() {
    if (user == null) return;
    try {
      const res = await getUser(user.user.phone, user.user.pass);
      if (res.success) {
        setUser(res);
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    if (slots.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadSlots();
    }
  }, [slots]);

  useEffect(() => {
    window.api.getBluetoothStatus().then((status) => {
      setConnected(Boolean(status));
    });

    const removeListener = window.api.onBluetoothStatus((status) => {
      setConnected(Boolean(status));
    });

    return () => removeListener();
  }, []);

  async function sendMessage(type) {
    if (type === "on") {
      const res = await window.api.openGate("on");
      if (res.success) toast.success("Message send!");
    } else if (type === "off") {
      const res = await window.api.openGate("off");
      if (res.success) toast.success("Message send!");
    } else {
      toast.info("Enter a valid message!");
    }
  }

  return (
    <div>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        theme="colored"
      />
      <nav className="navbar">
        {" "}
        <Link to="/" style={{ marginRight: "10px" }}>
          User
        </Link>
        <Link to="/admin">Admin</Link>
        <div>
          {connected ? (
            <div>
              <span
                onClick={() => setFlag((prev) => !prev)}
                style={{ color: "lime" }}
              >
                Bluetooth Connected
              </span>
            </div>
          ) : (
            <span
              onClick={() => setFlag((prev) => !prev)}
              style={{ color: "red" }}
            >
              Bluetooth Disconnected{" "}
            </span>
          )}
          {flag && (
            <div>
              <button onClick={() => window.location.reload()}>Reload</button>
              <span
                style={{
                  cursor: "pointer",
                  color: "green",
                  margin: "2px 4px",
                  fontWeight: "bold",
                }}
                onClick={() => sendMessage("on")}
              >
                {" "}
                On{" "}
              </span>
              <span
                style={{
                  cursor: "pointer",
                  color: "red",
                  margin: "2px 4px",
                  fontWeight: "bold",
                }}
                onClick={() => sendMessage("off")}
              >
                {" "}
                Off{" "}
              </span>
            </div>
          )}
        </div>
        {user != null && <button onClick={() => setUser(null)}>Logout</button>}
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <UserPage
              slots={slots}
              refrash={refrash}
              getSlots={loadSlots}
              userData={user}
              setUserData={setUser}
              isConnedcted={connected}
              userInput={{ phone, setPhone, password, setPassword }}
            />
          }
        />

        <Route path="/admin" element={<AdminPage slots={slots} />}>
          <Route index element={<Menu getSlots={loadSlots} />} />
          <Route path="add-user" element={<AddUser />} />
          <Route
            path="add-car"
            element={<AddCar userData={user} refrash={refrash} />}
          />
          <Route
            path="park-car"
            element={
              <ParkCar userData={user} refrash={refrash} getSlots={loadSlots} />
            }
          />
          <Route
            path="remove-car"
            element={
              <RemoveCar
                refrash={refrash}
                userData={user}
                getSlots={loadSlots}
              />
            }
          />
        </Route>
        <Route path="*" element={<PageNotFoud />} />
      </Routes>
    </div>
  );
}

export default App;
