import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Menu = ({ getSlots }) => {
  const handleAddSlot = async () => {
    const res = await window.api.addParkingSlot();

    if (res.success) {
      toast.success("Slot created! ID: " + res.slotId);
      getSlots();
    } else {
      toast.error(res.message);
    }
  };
  return (
    <div className="menu">
      <Link to="/admin/add-user">Add User</Link>
      <Link to="/admin/add-car">Add Car</Link>
      <Link to="/admin/park-car">Park Car</Link>
      <Link to="/admin/remove-car">Unpark Car</Link>
      <button onClick={handleAddSlot}>Add Slot</button>
    </div>
  );
};

export default Menu;
