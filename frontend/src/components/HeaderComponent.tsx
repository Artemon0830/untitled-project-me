import React from 'react';
import {NavLink} from "react-router-dom";
import styles from "../css/header.module.css"
import {useAuth} from "../context/AuthContext";
import {authService} from "../services/user.service.api";
import {useNavigate} from "react-router-dom";

const HeaderComponent = () => {
    let {user,logout,isAuth} = useAuth();
    let navigate = useNavigate();
    const handleLogout = async () => {
        await authService.logout();
        logout();
        navigate("/auth/sign-in");
    };
    return (
        <div>
            <ul className={styles.menu}>
                <li><NavLink to={'/'}>home</NavLink></li>
                <li><NavLink to={'/users'}>users</NavLink></li>
                {isAuth && <li><NavLink to={'/users/me'}>me</NavLink></li>}
                {!isAuth ?( <div><li><NavLink to={'/auth/sign-up'}>register</NavLink></li>
                <li><NavLink to={'/auth/sign-in'}>login</NavLink></li> </div> ) :(
                <li><button onClick={handleLogout} >logout</button></li>) }
                {user?.email &&<li><NavLink to={'articles/create'}>createArticle</NavLink></li>}
                <li><NavLink to={'articles'}>article</NavLink></li>

                {isAuth && <li>{user?.email}</li>}
            </ul>

        </div>
    );
};

export default HeaderComponent;