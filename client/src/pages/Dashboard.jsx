import { useState,useEffect } from "react";

function Dashboard(){

    const [formData, setFormData] = useState({
  company: "",
  role: "",
  location: "",
  status: "Applied"
});
    const [showForm, setShowForm] = useState(false);

const [applications, setApplications] = useState(() => {
  const savedApplications = localStorage.getItem("careerTrackApplications");

  return savedApplications
    ? JSON.parse(savedApplications)
    : [];
});
useEffect(() => {
  localStorage.setItem(
    "careerTrackApplications",
    JSON.stringify(applications)
  );
}, [applications]);

const [editingId, setEditingId] = useState(null);

const [statusFilter, setStatusFilter] = useState("All");

const [searchTerm, setSearchTerm] = useState("");

    const handleChange = (e) =>{
        const {name,value}=e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
  e.preventDefault();

  if (
    !formData.company.trim() ||
    !formData.role.trim() ||
    !formData.location.trim()
  ) {
    alert("Please fill in all fields.");
    return;
  }
    if (editingId !== null) {

    const updatedApplications = applications.map((app) =>
        app.id === editingId
            ? { ...app, ...formData }
            : app
    );

    setApplications(updatedApplications);

} else {

    const newApplication = {
        id: Date.now(),
        ...formData
    };

    setApplications([...applications, newApplication]);
}
setEditingId(null);

    setFormData({
        company: "",
        role: "",
        location: "",
        status: "Applied"
    });

    setShowForm(false);
};
               // Dynamically Change Count on adding Add application
    const totalApplications = applications.length;

const interviewCount = applications.filter(
  (app) => app.status === "Interview"
).length;

const selectedCount = applications.filter(
  (app) => app.status === "Selected"
).length;

const rejectedCount = applications.filter(
  (app) => app.status === "Rejected"
).length;

//  Delete Function 
const handleDelete=(id)=>{
    const updatedApplications=applications.filter(
        (app)=>app.id !== id
    );
    setApplications(updatedApplications);
}
//Edit Function
const handleEdit = (app) => {
    setFormData({
        company: app.company,
        role: app.role,
        location: app.location,
        status: app.status
    });

    setEditingId(app.id);
    setShowForm(true);
};

//Search and filter by name
const filteredApplications=applications.filter((app)=>{

    const matchesSearch=
    app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
    statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
});

    return (
        <main className="dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here's your job search overview.</p>
                </div>
                <button
  type="button"
  className="add-button"
  onClick={() => {
    setEditingId(null);
    setFormData({
      company: "",
      role: "",
      location: "",
      status: "Applied"
    });
    setShowForm(true);
  }}
>
  + Add Application
</button>
            </header>


            
{showForm && (
  <section className="recent-section">
    <h2>
    {editingId !== null ? "Edit Application" : "Add New Application"}
</h2>

   <form className="application-form" onSubmit={handleSubmit}>

      
<input
  type="text"
  name="company"
  placeholder="Company Name"
  value={formData.company}
  onChange={handleChange}
/>

<input
  type="text"
  name="role"
  placeholder="Job Role"
  value={formData.role}
  onChange={handleChange}
/>

<input
  type="text"
  name="location"
  placeholder="Location"
  value={formData.location}
  onChange={handleChange}
/>

<select
  name="status"
  value={formData.status}
  onChange={handleChange}
>
  <option value="Applied">Applied</option>
  <option value="Interview">Interview</option>
  <option value="Selected">Selected</option>
  <option value="Rejected">Rejected</option>
</select>


      <button type="submit" className="add-button">
        {editingId !== null ? "Update Application" : "Save Application"}
      </button>

    </form>
  </section>
)}

          {/* Shown Here dynamics changes of total count */}
<section className="stats-container">

  <div className="stat-card">
    <p>Total Applications</p>
    <h2>{totalApplications}</h2>
  </div>

  <div className="stat-card">
    <p>Interviews</p>
    <h2>{interviewCount}</h2>
  </div>

  <div className="stat-card">
    <p>Selected</p>
    <h2>{selectedCount}</h2>
  </div>

  <div className="stat-card">
    <p>Rejected</p>
    <h2>{rejectedCount}</h2>
  </div>

</section>

            

<section className="recent-section">
  <h2>Recent Applications</h2>
<div className="search-filter-container">

    <input
        type="text"
        placeholder="Search company, role or location..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />

    <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
    >
        <option value="All">All Statuses</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
    </select>

</div>


 {filteredApplications.length === 0 ? (
    <p>No matching applications found.</p>
) : (
    <div>
        
{filteredApplications.length === 0 ? (
  <p className="empty-message">
    No applications found. Add your first application!
  </p>
) : (
  <div className="table-container">
    <table className="applications-table">
      <thead>
        <tr>
          <th>Company</th>
          <th>Job Role</th>
          <th>Location</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {filteredApplications.map((app) => (
          <tr key={app.id}>
            <td className="company-name">{app.company}</td>
            <td>{app.role}</td>
            <td>{app.location}</td>

            <td>
              <span className={`status-badge status-${app.status.toLowerCase()}`}>
                {app.status}
              </span>
            </td>

            <td>
              <div className="application-actions">
                <button
                  type="button"
                  className="edit-button"
                  onClick={() => handleEdit(app)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => handleDelete(app.id)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

    </div>
)}
</section>

        </main>
    )
}

export default Dashboard;