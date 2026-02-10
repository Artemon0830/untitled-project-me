import React from 'react';
import {NavLink} from "react-router-dom";
import styles from "../css/header.module.css"

import {authService} from "../services/user.service.api";
import {useNavigate} from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import ThemeComponent from './ThemeComponent';
import Shopping from './Shopping';

const HeaderComponent = () => {
    let {user,isAuth,logout} = useAuth();
    let navigate = useNavigate();
    const handleLogout = async () => {
        await authService.logout();
        logout();
        navigate("/auth/sign-in");
    };
    return (
         <nav>
      <ul className={styles.menu}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/users">Users</NavLink>
        {isAuth &&<NavLink to="/users/me">Me</NavLink>}
        <NavLink to="/articles">Articles</NavLink>
        {isAuth && <NavLink to="/articles/create">Create Article</NavLink>}

        {!isAuth ? (
          <>
            <NavLink to="/auth/sign-up">Register</NavLink>
            <NavLink to="/auth/sign-in">Login</NavLink>
          </>
        ) : (
          <>
            {user?.email}
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
        <ThemeComponent/>
        <NavLink to="/shopping"><img src="https://img.icons8.com/?size=100&id=80857&format=png&color=000000"/></NavLink>
       
      </ul>
    
    </nav>
    );
};

export default HeaderComponent;