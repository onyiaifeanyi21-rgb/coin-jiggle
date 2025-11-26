import react, {useState} from 'react'
import React from "react";
import NavigationBar from '../components/NavigationBar'
import { allStyles } from "../styles/style";
import Maincontent from '../components/Maincards'
import {holdings} from '../data/crypto data'
import PortfolioComponent from '../components/PortfolioComponent';


function CryptoDashboard(){
const [currentpage, setcurrentpage] = useState("dashboard");
const [myHoldings, setmyHoldings] = useState(holdings);

const handleDelete = (id) =>{
    if (window.confirm("Do you want to delete this holding?")) {
        setmyHoldings(myHoldings.filter(h => h.id !==id))
    }
}
     const handleEdit = (id) => {
        alert(`Edit functionally will be implemented in the next component. Editing ID: $ {id}`);
     }   

return(
    <div style={allStyles.container}>
<NavigationBar currentpage={currentpage} onpagechange={setcurrentpage}/>
<main style={allStyles.main}>
    {
        currentpage === "dashboard" && (
            <Maincontent onNavigate={setcurrentpage}/>
        )

    }
    {
        currentpage === "portfolio" && (
            <PortfolioComponent onDelete={handleDelete} onEdit={handleEdit}/>
        )
    }
</main>
    </div>
)
}

export default CryptoDashboard;
