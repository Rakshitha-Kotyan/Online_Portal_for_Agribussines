import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    role: 'farmer' | 'consumer';
    name: string;
    email: string;
    password: string;
}

const userSchema: Schema = new Schema({
    role: {
        type: String,
        enum: ['farmer', 'consumer'],
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

const User = mongoose.model<IUser>('User', userSchema);

export default User;