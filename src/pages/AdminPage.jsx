import { Outlet } from "react-router-dom";

const AdminPage = ({ slots }) => {
  return (
    <div className="admin">
      <div>
        <h2>Available Parking Slots</h2>

        {slots.length === 0 ? (
          <p>No slots available</p>
        ) : (
          <div>
            {slots.map((slot) => (
              <p key={slot.p_id}>
                Parking slot no.
                {slot.p_id}
              </p>
            ))}
          </div>
        )}
      </div>
      <Outlet />
    </div>
  );
};

export default AdminPage;
