import Protected from "./components/Protected";
import { Routes,Route } from "react-router-dom";

import { lazy,Suspense } from "react";

const Login = lazy(()=> import('./pages/Auth'))
const DashBoard = lazy(()=> import ('./pages/DashBoard'))
const Profile = lazy(()=>import('./pages/Profile'))


export default function App(){

  return(
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/dashboard" element={
          <Protected>
                <DashBoard/>
          </Protected>
        }/>
        <Route
          path="/profile"
          element={
            <Protected>
                <Profile/>
            </Protected>
          }
          />
      </Routes>
    </Suspense>
  )
}

