import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { usersService } from "../services/user.service.api";
import { IUser, IUserUpdate } from "../models/IUserWithTokens";
import UpdateUserFormComponent from "../components/UpdateUserFormComponent";
import DeleteUserComponent from "../components/DeleteUserComponent";


const UserPage = () => {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<IUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (userId) {
      usersService.getUser(userId)
        .then(res => setUser(res.data))
        .catch(console.error);
    } else {
      usersService.getMe()
        .then(res => setUser(res.data))
        .catch(console.error);
    }
  }, [userId]);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
  <h2>{user.userName}</h2>
  <p>Email: {user.email}</p>
  <p>age: {user.age}</p>
  <p>created account:new Date({user.createdAt})</p>
  <p>update account:{user.updatedAt}</p>

  {!userId && (
    <>
      {!isEditing && (
        <button onClick={() => setIsEditing(true)}>
          ✏️ Edit profile
        </button>
      )}

      <div className={`edit-wrapper ${isEditing ? "open" : ""}`}>
        {isEditing && (
          <UpdateUserFormComponent
            user={user}
            onCancel={() => setIsEditing(false)}
            onSuccess={(updatedUser) => {
              setUser(updatedUser);
              setIsEditing(false);
            }}
          />
        )}
      </div>
      <DeleteUserComponent user={user}/>
    </>
  )}
</div>

  );
};
export default UserPage;
