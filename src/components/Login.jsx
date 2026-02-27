import { useState } from "react";
import { toast } from "react-toastify";
import { getUser } from "../utlis";

const Login = ({ onLogin }) => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!phone || !password) {
      toast.info("All fields are required");
      return;
    }

    console.log("Check 1");

    try {
      const res = await getUser(phone, password);

      if (res.success) {
        onLogin(res);
      } else {
        toast.error(res.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("User Not Found!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
        />

        <br />
        <input
          placeholder="Enter Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
