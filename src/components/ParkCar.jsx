import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ParkCar = ({ refrash, getSlots, userData }) => {
  const [carId, setCarId] = useState("");
  const [owner, setOwner] = useState(userData?.user.phone || "");
  const [slotId, setSlotId] = useState("");
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();

  const loadAvailableSlots = async () => {
    const res = await window.api.getAvailableSlots();
    if (res.success) {
      setSlots(res.slots);
    }
  };

  useEffect(() => {
    let mounted = true;

    const fetchSlots = async () => {
      const res = await window.api.getAvailableSlots();
      if (mounted && res.success) {
        setSlots(res.slots);
      }
    };

    fetchSlots();

    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!carId || !owner || !slotId) {
      toast.info("All fields are required");
      return;
    }

    try {
      const res = await window.api.parkCar({
        car_id: carId,
        owner: owner,
        p_id: Number(slotId),
      });

      if (res.success) {
        toast.success("Car parked successfully");
        refrash();
        getSlots();
        navigate("/admin");
      } else {
        setCarId("");
        setOwner("");
        setSlotId("");
        loadAvailableSlots();
        toast.error(res.message || "Error parking car");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Something went wrong");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Park Car</h2>

      <form onSubmit={handleSubmit}>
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
        {userData != null ? (
          <select value={carId} onChange={(e) => setCarId(e.target.value)}>
            <option value="">-- Select Car --</option>

            {userData?.cars
              ?.filter((car) => car.p_id == null)
              ?.map((car) => (
                <option key={car.car_id} value={car.car_id}>
                  {car.car_id}
                </option>
              ))}
          </select>
        ) : (
          <input
            type="text"
            value={carId}
            onChange={(e) => setCarId(e.target.value)}
            placeholder="Car Number"
          />
        )}
        <br />

        <select value={slotId} onChange={(e) => setSlotId(e.target.value)}>
          <option value="">-- Select Slot --</option>
          {slots.map((slot) => (
            <option key={slot.p_id} value={slot.p_id}>
              Slot no. {slot.p_id}
            </option>
          ))}
        </select>
        <br />

        <button type="submit">Park Car</button>
      </form>
    </div>
  );
};

export default ParkCar;
