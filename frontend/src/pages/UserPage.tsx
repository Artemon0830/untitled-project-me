import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { usersService } from "../services/user.service.api";
import { IUser } from "../models/IUserWithTokens";

const UserPage = () => {
    const { userId } = useParams<{ userId: string }>();  // will be undefined for /user/me
    const [user, setUser] = useState<IUser | null>(null);

    useEffect(() => {
        if (userId) {
            // Viewing another user by ID
            usersService.getUser(userId)
                .then(res => setUser(res.data))
                .catch(err => console.error(err));
        } else {
            // Viewing current logged-in user
            usersService.getMe()
                .then(res => setUser(res.data))
                .catch(err => console.error(err));
        }
    }, [userId]);

    if (!user) return <div>Loading...</div>;

    return (
        <div>
            <h2>{user.userName}</h2>
            <p>Email: {user.email}</p>
            <p>ID: {user._id}</p>
        </div>
    );
};

export default UserPage;


