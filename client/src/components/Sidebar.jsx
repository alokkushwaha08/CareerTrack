function Sidebar(){
    return (
        <aside className="sidebar">
            <h2 className="logo">CareerTrack</h2>

            <nav className="sidebar-nav">
                <a href="#" className="active">Dashboard</a>
                <a href="#" >Applications</a>
                <a href="#" >Reminders</a>
                <a href="#" >Profile</a>
            </nav>
            <div className="sidebar-footer">
                <p>CareerTrack v1.0</p>
            </div>
        </aside>
    )
}

export default Sidebar;