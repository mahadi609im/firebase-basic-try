import React, { use } from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import { Bounce, ToastContainer } from 'react-toastify';
import { AuthContext } from '../Context/AuthContext/AuthContext';

const RootLayout = () => {
  const { loading } = use(AuthContext);

  return (
    <div className="flex flex-col min-h-screen h-full">
      <Navbar></Navbar>
      <div className="flex-1 flex justify-center items-center my-10">
        {loading ? (
          <h3 className="text-2xl text-center font-semibold text-slate-500">
            Loading...
          </h3>
        ) : (
          <Outlet></Outlet>
        )}
      </div>
      <Footer></Footer>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  );
};

export default RootLayout;
