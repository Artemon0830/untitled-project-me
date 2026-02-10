import { useState } from "react";
import "../index.css"
const ThemeComponent = () => {
    const[isDark,setIsDark]=useState(false);

   const onClickHandle=()=>{
    setIsDark(!isDark)
   }


    return (
        <div className={isDark ? "dark" : "light"}>
            <button onClick={onClickHandle} >theme</button>
          

        </div>
    );
};

export default ThemeComponent;