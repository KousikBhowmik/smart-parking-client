import { toast } from "react-toastify";
import Login from "../components/Login";

const UserPage = ({
  userData,
  setUserData,
  isConnedcted,
  getSlots,
  refrash,
  slots,
}) => {
  if (!userData) {
    return <Login onLogin={setUserData} />;
  }

  async function sendMessage(type) {
    if (type === "open") {
      const res = await window.api.openGate(type);
      if (res.success) toast.success("Message send!");
      return true;
    } else if (type === "close") {
      const res = await window.api.openGate(type);
      if (res.success) toast.success("Message send!");
      return true;
    } else {
      return false;
    }
  }

  const handleSubmit = async (carId, msg) => {
    if (!carId) {
      toast.info("Car Id is required!");
      return;
    }
    const slot = slots.find((slot) => slot.p_id != null);

    if (!slot && msg === "open") {
      toast.info("No available slot found");
      return;
    }
    if (!sendMessage(msg)) return;

    try {
      if (msg === "open") {
        const res = await window.api.parkCar({
          car_id: carId,
          owner: userData.user.phone,
          p_id: slot.p_id,
        });

        if (res.success) {
          toast.success("Car parked successfully");
          refrash();
          getSlots();
        } else {
          console.log(res);
          toast.error("Error parking car");
        }
      } else {
        const res = await window.api.removeCar({
          car_id: carId,
        });

        if (res.success) {
          toast.success("Car removed from parking!");
          refrash();
          getSlots();
        } else {
          console.log(res);
          toast.error("Error removing car!");
        }
      }
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome {userData.user.full_name}</h2>

      {/* <h3>Your Cars</h3>

      <table>
        <tr>
          <th>No</th>
          <th>Car Number</th>
          <th>Paking Status</th>
        </tr>{" "}
        {userData.cars.map((car, i) => (
          <tr key={car.car_id}>
            <td>{i + 1}</td>
            <td>{car.car_id}</td>
            <td>{car.p_id ? "Parked" : "Not Parked"}</td>
          </tr>
        ))}
      </table> */}

      <h3>Your Cars</h3>

      <table>
        <tr>
          <th>No</th>
          <th>Car Number</th>
          <th>Parking No</th>
          <th>Gate</th>
        </tr>

        {userData.cars.map((car, j) => (
          <tr key={car.car_id}>
            <td>{j + 1}</td>
            <td>{car.car_id}</td>
            <td>{car.p_id != null ? car.p_id : "Not Parked"}</td>
            {isConnedcted ? (
              car.p_id != null ? (
                <td
                  onClick={() => handleSubmit(car.car_id, "close")}
                  style={{ cursor: "pointer" }}
                >
                  Unpark
                </td>
              ) : (
                <td
                  onClick={() => handleSubmit(car.car_id, "open")}
                  style={{ cursor: "pointer" }}
                >
                  Park
                </td>
              )
            ) : (
              <td>Manual Open</td>
            )}
          </tr>
        ))}
      </table>
    </div>
  );
};

export default UserPage;
