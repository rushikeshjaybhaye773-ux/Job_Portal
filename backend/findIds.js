import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Company } from './models/company.model.js';
import { User } from './models/user.model.js';

dotenv.config();

const findIds = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const company = await Company.findOne();
        const user = await User.findOne({ role: 'recruiter' });
        
        console.log('COMPANY_ID:', company?._id);
        console.log('USER_ID:', user?._id);
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

findIds();
