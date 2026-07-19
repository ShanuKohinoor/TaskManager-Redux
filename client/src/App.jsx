import Protected from "./components/Protected";

import { lazy,Suspense } from "react";

const Login = lazy(()=> import('./pages/Auth'))
const DashBoard = lazy(()=> import ('./pages/DashBoard'))
import { Routes,Route } from "react-router-dom";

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
      </Routes>
    </Suspense>
  )
}

