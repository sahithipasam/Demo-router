import { Routes, Route } from "react-router-dom";
import "./App.css";
import AppMenu from "./AppMenu";
import ViewPost from "./ViewPost/ViewPost";
import DoctorAppointment from "./Pages/Doctors/DoctorAppointment";
import Feedback from "./Pages/Feedback/Feedback";
import CoursesPage from "./Pages/CoursesPage";

function App() {
  return (
    <>
      {/* Navigation Bar */}
      <AppMenu />

      <Routes>
        {/* Home / Default Route */}
        <Route
          path="/"
          element={
            <h2
              style={{
                textAlign: "center",
                marginTop: "50px",
                color: "#ff6600",
              }}
            >
              Welcome to DemoRouter 🔥
            </h2>
          }
        />

        {/* ViewPost Page */}
        <Route path="/viewpost" element={<ViewPost />} />

        {/* Doctor Appointment Page */}
        <Route path="/doctors" element={<DoctorAppointment />} />

        {/* Feedback Page */}
        <Route path="/feedback" element={<Feedback />} />

        {/* Courses Page */}
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>
    </>
  );
}

export default App;
