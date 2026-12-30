
function Dashboard() {
  return (
    <div className="page-container">
      <h1>Business Dashboard</h1>
      <p>Welcome to Bexford Business Hub.</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Customers</h3>
          <p>0</p>
        </div>

        <div className="card">
          <h3>Total Employees</h3>
          <p>0</p>
        </div>

        <div className="card">
          <h3>Total Products</h3>
          <p>0</p>
        </div>

        <div className="card">
          <h3>Total Orders</h3>
          <p>0</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
