import React  from "react";
import {allStyles} from '../styles/style'
import { Wallet } from "lucide-react";
import { useState } from "react";

function NavigationBar({currentpage,onpagechange}) {
    
    return ( 
        <>
        <nav style={allStyles.nav}>
            <div style={allStyles.navinner}>
             <div style={allStyles.logo} onClick={() => onpagechange("dashboard")}>
                <Wallet size={32} color='white'/>
                <span style={allStyles.logoText}>coinjiggle</span>
                <div style={allStyles.navButtons}>
                    <button onClick={() => onpagechange("dashboard")}
                        style={{
                            ...allStyles.navButton,
                            ...(currentpage==="dashboard" ? allStyles.navButtonActive:allStyles.navButtonInactive )
                        }}
                        onMouseEnter={(e)=>{
                            if (currentpage != "dashboard") {
                                e.target.style.background = "#334155"
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (currentpage !== "portfolio") {
                                e.target.style.background="transport" 
                            }
                        }

                        } 
                        >
                        Dashboard
                    </button>


                      <button onClick={() => onpagechange("portfolio")}
                        style={{
                            ...allStyles.navButton,
                            ...(currentpage==="portfolio" ? allStyles.navButtonActive:allStyles.navButtonInactive )
                        }}
                        onMouseEnter={(e)=>{
                            if (currentpage != "portfolio") {
                                e.target.style.background = "#334155"
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (currentpage !== "portfolio") {
                                e.target.style.background="transport" 
                            }
                        }

                        } 
                        >
                        portfolio
                    </button>

                    


                </div>
             </div>
            </div>
            </nav>
        </>

    )
}

export default NavigationBar;