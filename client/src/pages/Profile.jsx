import { useSelector, useDispatch } from "react-redux";
import { FaUser, FaEnvelope, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { updateUser } from "../features/auth/authSlice";


export default function Profile(){

const {user}=useSelector(
(state)=>state.auth
);

const navigate=useNavigate();
const dispatch=useDispatch();


const [isEditing,setIsEditing]=useState(false);

const [name,setName]=useState(user?.name || "");
const [email,setEmail]=useState(user?.email || "");



const handleSave=async()=>{

try{

    const storeData=JSON.parse(
    localStorage.getItem("data")
    );

    const token=storeData?.token;

    const res=await axios.put(
    "http://localhost:5000/api/auth/profile",
    {
    name,
    email
    },
    {
    headers:{
    Authorization:`Bearer ${token}`
    }
    }
    );


    dispatch(
    updateUser(res.data.user)
    );


    localStorage.setItem(
    "data",
    JSON.stringify({
    ...storeData,
    user:res.data.user
    })
    );

    setIsEditing(false);
    }catch(error){
     console.log(error);

  }

}

return(

<div
    className="
    min-h-screen
    bg-gradient-to-br
    from-[#f7f5ff]
    via-[#f2effe]
    to-[#e6e0ff]
    flex
    items-center
    justify-center
    p-4
    relative
    overflow-hidden
    "
    >


    {/* Glow */}

    <div
        className="
        absolute
        top-10
        left-10
        w-72
        h-72
        bg-[#b09eff]/20
        rounded-full
        blur-3xl
        "
    />


    <div
      className="
      absolute
      bottom-10
      right-10
      w-80
      h-80
      bg-[#d0c4ff]/40
      rounded-full
      blur-3xl
      "
    />

    {/* Card */}

    <div
      className="
      relative
      w-full
      max-w-md
      bg-[#f2effe]/90
      backdrop-blur-xl
      border-2
      border-[#b09eff]
      rounded-3xl
      shadow-xl
      p-5
      sm:p-8
    "
    >
    {/* Back */}
    <button
    onClick={()=>navigate("/dashboard")}
    className="
    flex
    items-center
    gap-2
    text-[#1a1843]
    font-bold
    mb-6
    hover:text-[#83ca2a]
    transition
    "
    >

    <FaArrowLeft/>
    </button>
    {/* Avatar */}

    <div className="flex justify-center mb-5" >

    <div
        className="
        w-28
        h-28
        rounded-full
        bg-[#b09eff]
        flex
        items-center
        justify-center
        shadow-lg
        "
        >

        <FaUser
        className="
        text-6xl
        text-[#1a1843]
        "
        />

      </div>

    </div>
    <h1
    className="
    text-center
    text-3xl
    font-extrabold
    text-[#1a1843]
    mb-8
    "
    >
    My Profile
    </h1>

    {/* Name */}
    <div
    className="
    bg-[#d0c4ff]
    border
    border-[#b09eff]
    rounded-2xl
    p-4
    flex
    gap-4
    items-center
    mb-4
    "
    >

    <FaUser
    className="
    text-[#1a1843]
    text-xl
    "
    />

    <div className="flex-1">
        <p
        className="
        text-xs
        text-[#1a1843]/60
        font-bold
        "
        >
        Name
        </p>
        {
        isEditing ?

        <input
        value={name}
        onChange={(e)=>setName(e.target.value)}
        className="
        mt-2
        w-full
        bg-[#f2effe]
        border-2
        border-[#b09eff]
        rounded-xl
        px-3
        py-2
        text-[#1a1843]
        font-medium
        outline-none
        "
        />
        :
        <p
          className="
          font-bold
          text-[#1a1843]
          break-words
          "
          >
          {user?.name}
        </p>

        }

      </div>

    </div>

    {/* Email */}

    <div
      className="
      bg-[#d0c4ff]
      border
      border-[#b09eff]
      rounded-2xl
      p-4
      flex
      gap-4
      items-center
      "
    >
    <FaEnvelope
      className="
      text-[#1a1843]
      text-xl
      "
    />
<div className="flex-1">
    <p
      className="
      text-xs
      text-[#1a1843]/60
      font-bold
      "
      >
      Email
    </p>

{
isEditing ?

  <input
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
    className="
    mt-2
    w-full
    bg-[#f2effe]
    border-2
    border-[#b09eff]
    rounded-xl
    px-3
    py-2
    text-[#1a1843]
    font-medium
    outline-none
    "
  />
  :
  <p
    className="
    font-bold
    text-[#1a1843]
    break-all
    "
    >
    {user?.email}
  </p>
}
   </div>
</div>

{/* Buttons */}
  <div
    className="
    flex
    flex-col
    sm:flex-row
    justify-center
    gap-3
    mt-6
    "
    >
    {
    isEditing &&

      <button

        onClick={()=>{

        setIsEditing(false);

        setName(user?.name || "");

        setEmail(user?.email || "");

        }}

        className="
        w-full
        sm:w-1/3
        bg-[#d0c4ff]
        border
        border-[#b09eff]
        text-[#1a1843]
        font-bold
        py-3
        rounded-xl
        hover:bg-[#c4b5ff]
        transition
        "
        >
        Cancel
      </button>

     }

      <button

        onClick={()=>{

        if(isEditing){

        handleSave();

        }else{

        setIsEditing(true);

        }

        }}

        className="
        w-full
        sm:w-1/2
        bg-[#83ca2a]
        hover:bg-[#72b024]
        text-white
        font-bold
        py-3
        rounded-xl
        border
        border-[#6ba422]
        shadow-md
        transition
        active:scale-95
        "
        >

        {
        isEditing
        ?
        "Save Changes"
        :
        "Edit Profile"
        }

     </button>
    </div>
  </div>
</div>

)

}