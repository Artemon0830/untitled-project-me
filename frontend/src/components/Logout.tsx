import React, {useState} from 'react';
import {authService} from "../services/user.service.api";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

const Logout = () => {
    let {user} = useAuth();

    let navigate = useNavigate();
    const [message, setMessage] = useState('');

    const handlerLogout = async () => {
        await authService.logout();

        setMessage('Ви успішно вилоговались з системи');
        navigate('/auth/sign-in')
    };

    return (
        <div>
            <button onClick={handlerLogout}>logout</button>
            <p>{message}</p>
        </div>
    );
};

export default Logout;