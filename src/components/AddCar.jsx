import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddCar = ({ refrash, userData }) => {
  const [carId, setCarId] = useState("");
  const [owner, setOwner] = useState(userData?.user.phone || "");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!carId || !owner) {
      toast.info("All fields are required");
      return;
    }

    try {
      const res = await window.api.addCar({
        car_id: carId,
        owner: owner,
      });

      if (res.success) {
        toast.success("Car added successfully ");
        refrash();
        navigate("/admin");
      } else {
        setCarId("");
        setOwner("");
        toast.error(res.message || "Error adding car");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Car</h2>

      <form onSubmit={handleSubmit}>
        <br />

        {userData != null ? (
          <input type="text" value={userData.user.phone} />
        ) : (
          <input
            type="text"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Phone Number"
          />
        )}

        <br />

        <input
          type="text"
          value={carId}
          onChange={(e) => setCarId(e.target.value)}
          placeholder="Car Number"
        />

        <br />

        <button type="submit">Add Car</button>
      </form>
    </div>
  );
};

export default AddCar;
