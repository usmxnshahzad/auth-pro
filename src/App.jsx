import React from 'react';
import { useState } from 'react';
import Userform from "./UserForm";
import RoleSelector from "./RoleSelector";
import AdminForm from "./AdminForm";
import api from "./api/auth";
import "./index.css";
const App = () => {
  const [selectedRole,setSelectedRole]=useState(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [sucess,setSucess]=useState("");

  const handlRoleSelect=(role)=>{
    setSelectedRole(role);
    setError("");
    setSucess("")
  };
  const handleBack=()=>{
    setSelectedRole(null);
    setError("");
    setSucess("");
  };

  ///api calsss
  const handleSubmit=async(FormData,validationError)=>{
    if (validationError) return setError(validationError);
    setError("");
    setSucess("");
    setLoading(true);
    try{
      if (selectedRole==="user"){
        if (FormData.tab ==="register"){
          const res = await api.userRegister(FormData);
          setSucess(res.message);
        }else{
          await api.userLogin(FormData);
          setSucess("Login Sucessful! Redirecting....");

        }
        }else{
          await api.adminLogin(FormData);
          setSucess("Admin Verified")
        }
      
    }catch(err){
      setError(err.message||"Something went wrong.");
    }finally{
      setLoading(false)
    }
  };
  if(!selectedRole){
     return (
      <div className="auth-root">
        <div className="auth-grid-bg">
          <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
          <RoleSelector onSelect={handlRoleSelect}/>
        </div>
      </div>
  );
}

if (selectedRole==="user"){
  return(
    <div className="auth-root">
      <div className="auth-grid-bg">
        <div className="auth-card">
          <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
          <Userform
          onSubmit={handleSubmit}
          onBack={handleBack}
          loading={loading}
          error={error}
          success={sucess}/>
        </div>
      </div>
    </div>
  );
}
if (selectedRole==="admin"){
  return(
    <div className="auth-root admin-mode ">
      <div className="auth-grid-bg">
        <div className="auth-card">
          <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
          <AdminForm
          onSubmit={handleSubmit}
          onBack={handleBack}
          loading={loading}
          error={error}
          success={sucess}
          />
        </div>
      </div>
    </div>
  )
}

  }
export default App;
 