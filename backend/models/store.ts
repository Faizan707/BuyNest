import mongoose, { Schema, Types } from "mongoose";

interface IStore {
  name: string;
  description: string;
  logo?: string;
  owner: Types.ObjectId;
}

const StoreSchema = new Schema<IStore>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    logo: {
      type: String,
      trim: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const StoreModel = mongoose.model<IStore>("Store", StoreSchema);

export default StoreModel;
export type { IStore };
