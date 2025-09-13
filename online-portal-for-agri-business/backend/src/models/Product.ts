import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    farmer: Schema.Types.ObjectId;
}

const productSchema: Schema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    farmer: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export const Product = mongoose.model<IProduct>('Product', productSchema);