import { Link } from 'react-router-dom'
import './App.css'

export default function AppMenu() {
  return (
    <nav className="navbar">
      <h2 className="logo">DemoRouter</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/doctors">Doctors</Link></li>
        <li><Link to="/feedback">Feedback</Link></li>
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/viewpost">View Posts</Link></li>


      </ul>
    </nav>
  )
}
