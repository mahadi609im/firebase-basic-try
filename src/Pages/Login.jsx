import React, { use, useRef, useState } from 'react';
import { IoEye } from 'react-icons/io5';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import { Bounce, toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';
import { FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const emailRef = useRef(null);
  const [eye, setEye] = useState(false);

  const handleEye = () => {
    setEye(!eye);
  };
  const {
    handleSignInUser,
    handleSignInGoogle,
    handleSignInGithub,
    setLoading,
    resetPassword,
  } = use(AuthContext);

  const navigate = useNavigate('');

  const handleLogin = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    handleSignInUser(email, password)
      .then(() => {
        toast.success('Login Successfully', {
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
        navigate('/');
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
        setLoading(false);
      });
  };

  const handleSignInGoogleBtn = () => {
    handleSignInGoogle()
      .then(() => {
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
        navigate('/');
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
        setLoading(false);
      });
  };

  const handleSignInGithubBtn = () => {
    handleSignInGithub()
      .then(() => {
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
        navigate('/');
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
        setLoading(false);
      });
  };

  const handleResetPass = () => {
    const email = emailRef.current.value;
    console.log(email);
    resetPassword(email)
      .then(() => {
        alert('email send');
      })
      .catch(error => console.log(error.message));
  };

  return (
    <div className="max-w-1/2 w-full">
      <h3 className="text-2xl text-center font-semibold text-slate-500">
        Login page
      </h3>
      <form onSubmit={handleLogin} className="w-1/2 mt-5 mx-auto">
        <fieldset className="fieldset  flex flex-col justify-center items-center gap-5">
          <div className="w-full flex justify-center">
            <input
              type="email"
              className="input"
              name="email"
              ref={emailRef}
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

          <div className="w-full">
            <Link
              onClick={handleResetPass}
              className="cursor-pointer link-hover hover:text-blue-500"
            >
              Forget your password
            </Link>
          </div>

          <button className="btn btn-neutral w-1/2">Register</button>
        </fieldset>
      </form>
      <div className="flex justify-center items-center gap-5 mt-5">
        {/* Email */}
        <button
          onClick={() => navigate('/signup')}
          className="btn bg-white text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Email icon"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="black"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          Create new Account
        </button>
        {/* Google */}
        <button
          onClick={handleSignInGoogleBtn}
          className="btn bg-white text-black border-[#e5e5e5]"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>

        {/* GitHub */}
        <button
          onClick={handleSignInGithubBtn}
          className="btn bg-black text-white border-black"
        >
          <svg
            aria-label="GitHub logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path
              fill="white"
              d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"
            ></path>
          </svg>
          Login with GitHub
        </button>
      </div>
    </div>
  );
};

export default Login;
