import mongoose, { Schema, Types } from "mongoose";

interface IProduct {
  image: string;
  title: string;
  description: string;
  price: number;
  store: Types.ObjectId;
}

const ProductSchema = new Schema<IProduct>(
  {
    image: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    store: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },
  },
  { timestamps: true }
);

const ProductModel = mongoose.model<IProduct>("Product", ProductSchema);

export default ProductModel;
export type { IProduct };
