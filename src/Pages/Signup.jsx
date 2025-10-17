import React, { useContext, useState } from 'react';
import { IoEye } from 'react-icons/io5';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import { Bounce, toast } from 'react-toastify';
import { FaEyeSlash } from 'react-icons/fa';

const Signup = () => {
  const { handleCreateUser } = useContext(AuthContext);
  const [eye, setEye] = useState(false);

  const handleSignup = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const rePassword = e.target.rePassword.value;

    const password8len = /^[A-Za-z\d@$!%*?&]{8,}$/;
    const passwordLowerAndNumber = /^(?=.*[a-z])(?=.*\d).+$/;

    if (!password8len.test(password)) {
      toast.error(`password must be 8 character or longer`, {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'dark',
        transition: Bounce,
      });
      return;
    }

    if (!passwordLowerAndNumber.test(password)) {
      toast.error(`password must be one number`, {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'dark',
        transition: Bounce,
      });
      return;
    }

    if (password !== rePassword) {
      toast.error('password did not match', {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'dark',
        transition: Bounce,
      });
      return;
    }

    handleCreateUser(email, password)
      .then(result => {
        console.log(result.user);
        toast.success('SignUp Successfully', {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'dark',
          transition: Bounce,
        });
        e.target.reset();
      })
      .catch(error => {
        toast.error(`${error.message}`, {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'dark',
          transition: Bounce,
        });
      });
  };

  const handleEye = () => {
    setEye(!eye);
  };

  return (
    <div className="max-w-1/2 w-full">
      <h3 className="text-2xl text-center font-semibold text-slate-500">
        Signup page
      </h3>
      <form onSubmit={handleSignup} className="w-1/2 mt-5 mx-auto">
        <fieldset className="fieldset  flex flex-col justify-center items-center gap-5">
          <div className="w-full flex justify-center">
            <input
              type="text"
              className="input"
              name="name"
              placeholder="Enter your name"
            />
          </div>
          <div className="w-full flex justify-center">
            <input
              type="text"
              className="input"
              name="photo"
              placeholder="Enter your photo url"
            />
          </div>
          <div className="w-full flex justify-center">
            <input
              type="email"
              className="input"
              name="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="w-full flex justify-center relative">
            <input
              type={eye ? 'text' : 'password'}
              className="input z-0"
              name="password"
              placeholder="Enter your password"
            />
            <div onClick={handleEye} className="absolute top-2 right-5 z-10">
              {!eye ? (
                <IoEye
                  onClick={handleEye}
                  className="text-2xl text-slate-600 hover:text-slate-400 cursor-pointer"
                />
              ) : (
                <FaEyeSlash
                  onClick={handleEye}
                  className="text-2xl text-slate-600 hover:text-slate-400 cursor-pointer"
                />
              )}
            </div>
          </div>

          <div className="w-full flex justify-center relative">
            <input
              type={eye ? 'text' : 'password'}
              className="input"
              name="rePassword"
              placeholder="Enter your re-password"
            />
            <div className="absolute top-2 right-5 z-10">
              {!eye ? (
                <IoEye
                  onClick={handleEye}
                  className="text-2xl text-slate-600 hover:text-slate-400 cursor-pointer"
                />
              ) : (
                <FaEyeSlash
                  onClick={handleEye}
                  className="text-2xl text-slate-600 hover:text-slate-400 cursor-pointer"
                />
              )}
            </div>
          </div>

          <button className="btn btn-neutral w-1/2">Register</button>
        </fieldset>
      </form>
    </div>
  );
};

export default Signup;
