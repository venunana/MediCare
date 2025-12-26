// import { Route, Routes } from "react-router-dom";
// import "./App.css";
// import MainLayout from "./layouts/MainLayout";
// import Home from "./pages/Home";
// import Register from "./pages/Register/Register";
// import AboutUs from "./pages/AboutUs";
// import UserManagement from "./pages/Admin/UserManagement";
// import PatientList from "./pages/Admin/PatientList";


// const App = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<MainLayout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/about-us" element={<AboutUs />} />
//         <Route path="/admin/users" element={<UserManagement />} />
//         <Route path="/patients" element={<PatientList />} />
//       </Route>
//     </Routes>
//   );
// };

// export default App;




import { Route, Routes } from "react-router-dom";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Register from "./pages/Register/Register";
import AboutUs from "./pages/AboutUs";
import UserManagement from "./pages/Admin/UserManagement";
import PatientList from "./pages/Admin/PatientList";
import PatientDashboard from "./pages/Admin/PatientDashboard";
import PatientDetails from "./pages/Admin/PatientDetails";
import EditPatient from "./pages/Admin/EditPatient";
import ExportRequest from "./pages/Admin/ExportRequest";
import ApprovalDashboard from "./pages/Admin/ApprovalDashboard";
import MyExportRequests from "./pages/Admin/MyExportRequests";
import Login from "./pages/Login";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />  
        <Route path="register" element={<Register />} />
        <Route path="about-us" element={<AboutUs />} />
        <Route path="admin/users" element={<UserManagement />} />
        <Route path="patients" element={<PatientList />} />
        <Route path="dashboard" element={<PatientDashboard />} />
        <Route path="patients/:id" element={<PatientDetails />} />
        <Route path="patients/:id/edit" element={<EditPatient />} />
        <Route path="export-request" element={<ExportRequest />} />
        <Route path="approval-dashboard" element={<ApprovalDashboard />} />
        <Route path="my-export-requests" element={<MyExportRequests />} />
      </Route>
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default App;
