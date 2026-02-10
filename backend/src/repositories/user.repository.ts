import { ISignUpData, IUser, IUserResponse, IUserUpdate } from "../interfaces/user.interface";
import { User } from "../models/user.model";

class UserRepository {
    public async getUsers(): Promise<IUser[]> {
        return await User.find({});
    }
    public async createUser(dto:ISignUpData): Promise<IUserResponse> {
        return await User.create(dto);
    }
    public async getUserById(userId: string): Promise<IUser | null> {
        return await User.findById(userId);
    }


    public async updateMe(userId: string, dto: IUserUpdate): Promise<IUser> {
        return await User.findByIdAndUpdate(userId, dto, { new: true });
    }

    public async deleteMe(userId: string): Promise<void> {
        await User.deleteOne({ _id: userId });
    }
    public async getUserByEmail(email:string): Promise<IUser | null> {
        return await User.findOne({email}).select('+password');
    }
}

export const userRepository = new UserRepository();

