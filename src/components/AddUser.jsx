import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddUser = () => {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    password: "",
    passTemp: "",
  });

  const navigate = useNavigate();
  
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.passTemp) {
      toast.info("Passwords are not same!");
      return;
    }
    
    const response = await window.api.createUser(form);

    if (response.success) {
      toast.success("User created successfully!");
      navigate("/admin");
    } else {
      setForm({
        full_name: "",
        phone: "",
        email: "",
        password: "",
        passTemp: "",
      });
      toast.error(response.message);
    }
  };

  return (
    <div style={{ padding: "20px 10px" }}>
      <h1>Add user</h1>

      <form onSubmit={handleSubmit}>
        <input
          required
          name="full_name"
          value={form.full_name}
          placeholder="Full Name"
          minLength={4}
          onChange={handleChange}
        />
        <br />
        <input
          required
          minLength={10}
          maxLength={10}
          name="phone"
          value={form.phone}
          placeholder="Phone"
          onChange={handleChange}
        />
        <br />
        <input
          required
          name="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
        />
        <br />
        <input
          required
          name="password"
          value={form.password}
          type="password"
          minLength={5}
          placeholder="Password"
          onChange={handleChange}
        />
        <br />
        <input
          required
          name="passTemp"
          value={form.passTemp}
          type="password"
          minLength={5}
          placeholder="Re-Enter"
          onChange={handleChange}
        />
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default AddUser;
