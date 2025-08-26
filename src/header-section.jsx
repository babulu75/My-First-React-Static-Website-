import React from "react";
import NavbarSection from "./navbarSection";
import "./app.css";
import AlertNotification from "./alertnotification"
function HeaderSection(){
    return(
        <>
        <div className="header-section">
            <div className="Logo">
                <h2>Gradious Technologies</h2>
            </div>
            <NavbarSection></NavbarSection>
            <div className="loginSignup">
                <button className="login" onClick={()=>{
                    alert("This Feature will be added soon");
                }}>Login</button>
                <button className="signup" onClick={()=>{
                    alert("This Feature will be added soon");
                }}>Signup</button>
            </div>
            
        </div>
        </>
    )
}

export default HeaderSection;