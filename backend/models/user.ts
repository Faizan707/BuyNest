import mongoose, { Schema } from "mongoose";

interface IUser {
  name: string;
  email: string;
  password: string;
  isSeller: boolean;
}

const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
    select: false,
  },
  isSeller: {
    type: Boolean,
    default: false,
  },
});

const UserModel = mongoose.model<IUser>("User", UserSchema);

export default UserModel;
export type { IUser };
