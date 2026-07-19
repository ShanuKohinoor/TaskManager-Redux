import { useState } from "react";
import { login } from "../features/auth/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin,setIsLogin] = useState(true)
  const [name,setName] = useState('')
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error,setError] = useState('')

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault()
    console.log(name,email,password);
    
    if(!email || !password){
      setError('please enter email & password')
      return
    }
  
    const userData = {
      user: {
        name: email.split("@")[0],
        email: email,
      },
      token: "task12345",
    };

    localStorage.setItem("data", JSON.stringify(userData));
    dispatch(login(userData));
    navigate("/dashboard");
  };

  return (
   <div className="min-h-screen bg-[#fcfbfe] flex items-center justify-center p-5 relative overflow-hidden">
      
      {/* Decorative large purple curve background at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-[#9A75D1] rounded-t-[100%] scale-x-150 transform translate-y-12 -z-10"></div>

      {/* Main Container Card */}
      <div className="w-full max-w-sm bg-gradient-to-b from-[#E3DCF7] to-[#C9BBEA] border border-[#B3A4DE] rounded-2xl p-6 shadow-xl backdrop-blur-sm">
        
        {/* Logo Header Header Component */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-8 h-8 bg-gray-950 rounded-full flex items-center justify-center font-bold text-[#9A75D1] shadow-md">
            ST
          </div>
          <span className="text-xl font-bold text-gray-800 tracking-tight">SmartTask</span>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#A694DC] mb-6">
          
          <button 
            onClick={()=>setIsLogin(true)}
            className={`flex-1 py-2 text-sm font-bold rounded-t-lg transition-all ${
              isLogin
                ? 'bg-[#D2C8F2] text-[#553C9A] border-t border-x border-[#A694DC]'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
             Login
          </button>

          <button 
            onClick={()=>setIsLogin(false)}
            className={`flex-1 py-2 text-sm font-bold rounded-t-lg transition-all ${
              !isLogin
                ? 'bg-[#D2C8F2] text-[#553C9A] border-t border-x border-[#A694DC]'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
               Signup
          </button>
        </div>

        {/* Error Message Display if exists */}
        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2 mb-4 text-center font-medium">
            {error}
          </p>
        )}

        {/* Dynamic Header Title */}
        <h1 className="text-center text-xs text-purple-700 font-medium tracking-wide uppercase mb-4">
          {isLogin ? 'Login': 'Create an Account'}
        </h1>


        {/* Signup only field */}
        <form onSubmit={handleLogin} className="space-y-4">
         {!isLogin && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
            <input 
              value={name} 
              placeholder="Enter your name" 
              onChange={(e)=>setName(e.target.value)}
              className="w-full bg-[#F3F0FC] border border-[#C5BBEA] text-gray-800 placeholder-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#805AD5] focus:bg-white transition shadow-inner"
            />
          </div>
         )}

         {/* For Both Login and Signup */}
         <div>
           <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
           <input 
             value={email} 
             placeholder="Enter your email" 
             onChange={(e)=>setEmail(e.target.value)}
             className="w-full bg-[#F3F0FC] border border-[#C5BBEA] text-gray-800 placeholder-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#805AD5] focus:bg-white transition shadow-inner"
           />
         </div>
         
         <div>
           <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
           <input 
             type="password" 
             value={password} 
             placeholder="Enter your password" 
             onChange={(e)=>setPassword(e.target.value)}
             className="w-full bg-[#F3F0FC] border border-[#C5BBEA] text-gray-800 placeholder-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#805AD5] focus:bg-white transition shadow-inner"
           />
         </div>

         <div className="pt-2">
           <button 
             type="submit"
             className="w-1/3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-semibold py-2 px-4 rounded-lg text-sm shadow-md transition transform active:scale-95"
           >
             {isLogin?'Login' : 'Signup'}
           </button>
         </div>
        </form>
      </div>
   </div>
  )
}