import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    mobile: {
        type: String,
        trim: true,
        default: '',
    },
    password: {
        type: String,
        required: true,
    },
    status: {
        type: Number,
        enum: [0, 1],
        default: 1,
    },
    role_id: {
        type: Number,
        required: true,
    },
    permissions: {
        blogs: { type: Boolean, default: false },
        listing: { type: Boolean, default: false },
    },
}, {
    timestamps: true
});

const Admin = mongoose.model('Admin', AdminSchema);
export default Admin;
