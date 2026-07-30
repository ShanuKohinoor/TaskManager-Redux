import { useState } from "react";
import { login } from "../features/auth/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaExclamationTriangle, FaCheckCircle} from "react-icons/fa";
import axios from "axios";
import brandIllustration from "../assets/taskmngr.png";
import smartTaskLogo from "../assets/smartTask-logo.png"


export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

    const clearErrors = () => {
      setNameError("");
      setEmailError("");
      setPasswordError("");
      setConfirmPasswordError("");
      setServerError("");
    };

  const handleSubmit = async (e) => {
    e.preventDefault();
     
    clearErrors()               // reset fields

    if (!isLogin && !name) {
      setNameError("Please enter your name");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!isLogin && !nameRegex.test(name)) {
      setNameError("Name should contain only letters");
      return;
    }

    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      return;
    }

    try {
      let res;

      if (isLogin) {
        res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
          email,
          password,
        });
      } else {
        res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
          name,
          email,
          password,
        });
      }

      const userData = res.data;

      localStorage.setItem("data", JSON.stringify(userData));

      dispatch(login(userData));

      if (isLogin) {
        navigate("/dashboard");
      } else {
        setSuccessMessage("Account created! You can now log in.");
        setTimeout(() => {
          setIsLogin(true);
          setSuccessMessage("");
        }, 5000);
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };


  return (
    <div className="
      min-h-screen
      overflow-y-auto
      bg-[#f3f0ff]
      flex
      items-center
      justify-center
      p-4
      sm:p-6
      font-sans
    ">

      {/* Notification */}
      {successMessage && (
        <div
          className="
            fixed
            top-4
            right-4
            sm:top-6
            sm:right-6
            bg-[#8cc63f]
            text-white
            px-3
            py-2
            sm:px-5
            sm:py-3
            rounded-xl
            sm:rounded-2xl
            shadow-xl
            z-50
            font-semibold
            flex
            items-center
            gap-1.5
            sm:gap-2
            text-xs
            sm:text-sm
            max-w-[260px]
            sm:max-w-none
            overflow-hidden
          "
        >
          <FaCheckCircle 
            className="text-sm sm:text-base shrink-0"
          />

          <span>
            {successMessage}
          </span>

          <div
            className="
              absolute
              bottom-0
              left-0
              h-1
              w-full
              bg-white/80
              animate-[shrink_5s_linear_forwards]
            "
          />
        </div>
      )}

      {/* Main Outer Card */}
      <div
        className="
          w-full
          max-w-[1080px]
          my-6
          bg-[#f8f6ff]
          border-2
          border-[#dcd6ff]
          rounded-[2.5rem]
          shadow-lg
          flex
          flex-col
          lg:flex-row
          overflow-hidden
        "
      >


        {/* LEFT BRAND SECTION */}

        <div
          className="
            flex
            w-full
            lg:w-1/2
            bg-[#ede9ff]
            border-b-2
            lg:border-b-0
            lg:border-r-2
            border-[#dcd6ff]
            flex-col
            items-center
            justify-center
            p-5
            sm:p-8
            lg:p-12
            text-center
          "
        >


          {/* Logo Header */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              items-center
              gap-2
              sm:gap-3
              mb-6
              lg:mb-8
            "
          >

            <div
              className="
                w-12
                h-12
                sm:w-14
                sm:h-14
                flex
                items-center
                justify-center
                rounded-2xl
                overflow-hidden
              "
            >

              <img
                src={smartTaskLogo}
                alt="SmartTask Logo"
                className="
                  w-full
                  h-full
                  object-cover
                "
              />

            </div>


            <h1
              className="
                text-xl
                sm:text-2xl
                font-black
                text-[#16123f]
                tracking-tight
              "
            >
              SmartTask
            </h1>

          </div>



          {/* Illustration */}

          <div
            className="
              w-36
              sm:w-52
              lg:w-full
              lg:max-w-[380px]
              mb-4
              lg:mb-8
              flex
              items-center
              justify-center
            "
          >

            <img
              src={brandIllustration}
              alt="Brand Illustration"
              className="
                w-full
                h-auto
                object-contain
                mix-blend-multiply
              "
            />

          </div>



          {/*Motivational message*/}

          <div className="max-w-xs space-y-2">

            <h2
              className="
                text-xl
                sm:text-2xl
                font-black
                text-[#16123f]
                tracking-tight
              "
            >
              Turn Plans Into Action
            </h2>


            <p
              className="
                text-sm
                sm:text-md
                font-medium
                text-[#16123f]/70
                leading-relaxed
              "
            >
              Small steps every day lead to big achievements.
            </p>

          </div>


        </div>


        {/* RIGHT AUTH SECTION */}
        <div
          className="
            w-full
            lg:w-1/2
            flex
            items-center
            justify-center
            p-4
            sm:p-6
            lg:p-12
            bg-[#f8f6ff]
          "
        >

          <div
            className={`
              w-full
              ${isLogin ? "max-w-[400px]" : "max-w-[370px]"}
              bg-[#ffffff]/60
              backdrop-blur-md
              border-2
              border-[#dcd6ff]
              rounded-[2rem]
              ${isLogin ? "p-6 sm:p-8" : "p-5 sm:p-6"}
              shadow-sm
            `}
          >


            {/* Toggle Switching */}

            <div
              className="
                flex
                mb-3
                bg-[#ede9ff]
                rounded-2xl
                p-1.5
                border
                border-[#dcd6ff]
              "
            >

              <button
                type="button"
                onClick={() => {
                  setIsLogin(true);
                  clearErrors();
                  setName('')
                  setEmail('')
                  setPassword('')
                  setConfirmPassword('')
                }}
                className={`
                  flex-1
                  py-2.5
                  rounded-xl
                  font-bold
                  text-sm
                  transition-all
                  duration-200
                  ${
                    isLogin
                      ? "bg-[#8b7bd8] text-white shadow-md"
                      : "text-[#16123f]/60 hover:text-[#16123f]"
                  }
                `}
              >
                Login
              </button>


              <button
                type="button"
                onClick={() => {
                  setIsLogin(false);
                  clearErrors();
                    setName("");
                    setEmail("");
                    setPassword("");
                    setConfirmPassword("");
               }}
                className={`
                  flex-1
                  py-2.5
                  rounded-xl
                  font-bold
                  text-sm
                  transition-all
                  duration-200
                  ${
                    !isLogin
                      ? "bg-[#8b7bd8] text-white shadow-md"
                      : "text-[#16123f]/60 hover:text-[#16123f]"
                  }
                `}
              >
                Signup
              </button>

            </div>

            {/* Form Title */}

            <h2
              className="
                text-center
                text-lg
                font-bold
                text-[#16123f]
                mt-1
                mb-2
              "
            >
              {isLogin ? "Welcome Back" : "Create an Account"}
            </h2>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className={isLogin ? "space-y-4" : "space-y-2"}
            >


              {!isLogin && (

                <div>

                  <label className="
                    block
                    mb-1
                    text-sm
                    font-semibold
                    text-[#16123f]
                  ">
                    Username
                  </label>


                  <input
                    type="text"
                    value={name}
                    placeholder="Enter your name"
                    onChange={(e) => {
                      setName(e.target.value);
                      setNameError('')
                      setServerError("");
                    }}
                    className="
                      w-full
                      bg-white
                      border
                      border-[#d6ccff]
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      font-medium
                      text-[#16123f]
                      placeholder-[#16123f]/40
                      focus:outline-none
                      focus:border-[#8f7df8]
                      focus:ring-2
                      focus:ring-[#8f7df8]/20
                      transition-all
                      shadow-sm
                    "
                  />


                  {nameError && (
                    <p className="
                      text-red-500
                      text-xs
                      mt-1.5
                      flex
                      gap-1.5
                      items-center
                      font-semibold
                    ">
                      <FaExclamationTriangle className="text-sm" />
                      {nameError}
                    </p>
                  )}

                </div>

              )}

              <div>

                <label className="
                  block
                  mb-1
                  text-sm
                  font-semibold
                  text-[#16123f]
                ">
                  Email
                </label>


                <input
                  type="email"
                  value={email}
                  placeholder="Enter your email"
                  onChange={(e) =>{
                    setEmail(e.target.value)
                    setEmailError('')
                    setServerError("");
                  }}
                  className="
                    w-full
                    bg-white
                    border
                    border-[#d6ccff]
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-medium
                    text-[#16123f]
                    placeholder-[#16123f]/40
                    focus:outline-none
                    focus:border-[#8f7df8]
                    focus:ring-2
                    focus:ring-[#8f7df8]/20
                    transition-all
                    shadow-sm
                  "
                />

                {emailError && (
                  <p className="
                    text-red-500
                    text-xs
                    mt-1.5
                    flex
                    gap-1.5
                    items-center
                    font-semibold
                  ">
                  <FaExclamationTriangle className="text-sm" />
                    {emailError}
                  </p>
                )}

              </div>




              <div>

                <label className="
                  block
                  mb-1
                  text-sm
                  font-semibold
                  text-[#16123f]
                ">
                  Password
                </label>


                <input
                  type="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError('')
                    setServerError("");
                  }}
                  className="
                    w-full
                    bg-white
                    border
                    border-[#d6ccff]
                    rounded-xl
                    px-4
                    py-3
                    text-sm
                    font-medium
                    text-[#16123f]
                    placeholder-[#16123f]/40
                    focus:outline-none
                    focus:border-[#8f7df8]
                    focus:ring-2
                    focus:ring-[#8f7df8]/20
                    transition-all
                    shadow-sm
                  "
                />


                {passwordError && (

                  <p className="
                    text-red-500
                    text-xs
                    mt-1.5
                    flex
                    gap-1.5
                    items-center
                    font-semibold
                  ">
                   <FaExclamationTriangle className="text-sm" />
                    {passwordError}
                  </p>

                )}

              </div>




              {!isLogin && (

                <div>

                  <label className="
                    block
                    mb-1
                    text-sm
                    font-semibold
                    text-[#16123f]
                  ">
                    Confirm Password
                  </label>


                  <input
                    type="password"
                    value={confirmPassword}
                    placeholder="Re-enter password"
                    onChange={(e) => {
                      setConfirmPassword(e.target.value)
                      setConfirmPasswordError('')
                      setServerError("");
                   }}
                    className="
                      w-full
                      bg-white
                      border
                      border-[#d6ccff]
                      rounded-xl
                      px-4
                      py-3
                      text-sm
                      font-medium
                      text-[#16123f]
                      placeholder-[#16123f]/40
                      focus:outline-none
                      focus:border-[#8f7df8]
                      focus:ring-2
                      focus:ring-[#8f7df8]/20
                      transition-all
                      shadow-sm
                    "
                  />


                  {confirmPasswordError && (

                    <p className="
                      text-red-500
                      text-xs
                      mt-1.5
                      flex
                      gap-1.5
                      items-center
                      font-semibold
                    ">
                     <FaExclamationTriangle className="text-sm" />
                      {confirmPasswordError}
                    </p>

                  )}

                </div>

              )}

              {serverError && (

                <p className="
                  text-red-500
                  text-sm
                  font-semibold
                  flex
                  gap-2
                  items-center
                  justify-center
                  pt-2
                ">
               <FaExclamationTriangle className="text-sm" />
                  {serverError}
                </p>

              )}


              {/* Action Button */}

              <div className="
                pt-2
                flex
                justify-center
              ">


                <button
                  type="submit"
                  className="
                    w-40
                    sm:w-44
                    bg-[#8cc63f]
                    hover:bg-[#7eb835]
                    text-white
                    font-bold
                    py-3
                    rounded-xl
                    transition-all
                    active:scale-95
                    shadow-md
                    shadow-[#8cc63f]/20
                    text-sm
                    mb-2
                  "
                >
                  {isLogin ? "Login" : "Signup"}
                </button>


              </div>


            </form>


          </div>


        </div>


      </div>


    </div>

  );
}