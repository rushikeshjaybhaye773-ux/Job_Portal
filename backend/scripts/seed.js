import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    salary: { type: Number, required: true },
    location: { type: String, required: true },
    jobType: { type: String, required: true },
    experienceLevel: { type: Number, required: true },
    position: { type: Number, required: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: false },
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    applications: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Application' }]
}, { timestamps: true });

const Job = mongoose.models.Job || mongoose.model("Job", jobSchema);

const seedJobs = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        const locations = ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"];
        const titles = ["Frontend Developer", "Backend Developer", "Data Science", "FullStack Developer"];
        const salaries = [30000, 35000, 50000, 80000, 95000, 120000, 200000, 450000];
        const descriptions = [
            "We are looking for a highly skilled developer to join our dynamic team. You will be responsible for building scalable web applications, collaborating with cross-functional teams, and defining system architecture. Ideal candidates have strong problem-solving skills and a passion for technology.",
            "Expert needed for building robust backend services and scalable applications. You will write clean, maintainable code and integrate various third-party APIs. Experience with high-traffic systems and microservices is a huge plus.",
            "Join us to analyze large datasets, build predictive machine learning models, and derive actionable business insights. You should be proficient in statistical analysis, data visualization, and writing production-ready code.",
            "Full-stack development position for experienced professionals ready to take ownership of entire features from database to frontend. You will work in a fast-paced agile environment using modern tech stacks.",
            "Great opportunity for a fast-learner to work on cutting-edge technologies. We encourage innovation, continuous learning, and provide a supportive environment for career growth. Come build the future with us."
        ];
        
        const jobs = Array.from({ length: 60 }, (_, index) => {
            const title = titles[Math.floor(Math.random() * titles.length)];
            const location = locations[Math.floor(Math.random() * locations.length)];
            const salary = salaries[Math.floor(Math.random() * salaries.length)];
            const description = descriptions[Math.floor(Math.random() * descriptions.length)];
            
            return {
                title,
                description,
                requirements: ["React", "Node.js", "Python", "MongoDB", "SQL"].sort(() => 0.5 - Math.random()).slice(0, 3),
                salary,
                location,
                jobType: Math.random() > 0.5 ? "Full-time" : "Remote",
                experienceLevel: Math.floor(Math.random() * 5) + 1,
                position: Math.floor(Math.random() * 5) + 1,
            };
        });

        await Job.deleteMany({});
        await Job.insertMany(jobs);
        console.log("Database seeded successfully with test jobs!");
        
        process.exit();
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedJobs();
