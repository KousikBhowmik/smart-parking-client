import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const RemoveCar = ({ refrash, getSlots, userData }) => {
  const [carId, setCarId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!carId) {
      toast.info("Car Id is required!");
      return;
    }

    try {
      const res = await window.api.removeCar({
        car_id: carId,
      });

      if (res.success) {
        toast.success("Car removed from parking!");
        refrash();
        getSlots();
        navigate("/admin");
      } else {
        setCarId("");
        toast.error(res.message || "Error adding car");
      }
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return userData != null ? (
    <div>
      <h2>Remove Car</h2>
      <form onSubmit={handleSubmit}>
        <p>{userData.user.phone}</p>
        <br />
        <select value={carId} onChange={(e) => setCarId(e.target.value)}>
          <option value="">-- Select Slot --</option>
          {userData.parkedCars.map((car) => (
            <option key={car.car_id} value={car.car_id}>
              {car.car_id}
            </option>
          ))}
        </select>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  ) : (
    <div>
      {" "}
      To Unpark you have to <Link to="/"> login!</Link>{" "}
    </div>
  );
};

export default RemoveCar;
