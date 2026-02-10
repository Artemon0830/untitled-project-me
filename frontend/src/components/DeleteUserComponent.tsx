import React, { FC, useState } from "react";
import { IUser } from "../models/IUserWithTokens";
import { authService, usersService } from "../services/user.service.api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import '../index.css'
interface IProps {
  user: IUser;
}

const DeleteUserComponent: FC<IProps> = ({ user }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const{logout}=useAuth()

  const handleDelete = async () => {
    try {
      setLoading(true);
      await usersService.deleteMe();
      await authService.logout
        logout();
        navigate("/auth/sign-in");
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={() => setShowConfirm(true)} style={{ color: "red" }}>
        🗑 Delete my account
      </button>

      {showConfirm && (
        <div className="modal-backdrop">
          <div className="modal">
            <p>❗ Ви дійсно хочете видалити свій акаунт?</p>

            <div className="actions">
              <button
                onClick={handleDelete}
                disabled={loading}
                style={{ background: "red", color: "white" }}
              >
                {loading ? "Deleting..." : "Так"}
              </button>

              <button onClick={() => setShowConfirm(false)}>
                Відмінити
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteUserComponent;
