import React from "react";
import Header from "../components/shared/Header";
import { Outlet } from "react-router-dom";
import Footer from "../components/shared/Footer";



const MainLayout = () => {
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};
// const MainLayout = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <nav className="bg-blue-600 text-white p-4">
//         <h1 className="text-xl font-bold">Surgery Dept</h1>
//       </nav>
//       <div className="p-4">
//         <Outlet />  {/* <--- IF THIS IS MISSING, THE PAGE IS BLANK */}
//       </div>
//     </div>
//   );
// };

export default MainLayout;
