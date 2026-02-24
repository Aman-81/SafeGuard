// Seed initial student data to MongoDB
const Student = require('../models/Student');

async function seedStudents() {
    try {
        // Check if students already exist
        const count = await Student.countDocuments();
        if (count > 0) {
            console.log('✅ Students already seeded');
            return;
        }

        const students = [
            {
                studentId: 'STU001',
                name: 'Alex Johnson',
                grade: '9th Grade',
                age: 14,
                email: 'alex.johnson@school.edu',
                riskLevel: 'high',
                status: 'active',
                assignedCounselor: 'Dr. Sarah Johnson',
                enrollmentDate: new Date('2023-09-01'),
                lastContact: new Date('2024-12-13'),
                notes: []
            },
            {
                studentId: 'STU002',
                name: 'Emma Davis',
                grade: '10th Grade',
                age: 15,
                email: 'emma.davis@school.edu',
                riskLevel: 'medium',
                status: 'active',
                assignedCounselor: 'Mr. Michael Chen',
                enrollmentDate: new Date('2022-09-01'),
                lastContact: new Date('2024-12-12'),
                notes: []
            },
            {
                studentId: 'STU003',
                name: 'Michael Brown',
                grade: '8th Grade',
                age: 13,
                email: 'michael.brown@school.edu',
                riskLevel: 'low',
                status: 'active',
                assignedCounselor: 'Dr. Sarah Johnson',
                enrollmentDate: new Date('2023-09-01'),
                lastContact: new Date('2024-12-10'),
                notes: []
            },
            {
                studentId: 'STU004',
                name: 'Sophia Martinez',
                grade: '11th Grade',
                age: 16,
                email: 'sophia.martinez@school.edu',
                riskLevel: 'critical',
                status: 'active',
                assignedCounselor: 'Ms. Emily Rodriguez',
                enrollmentDate: new Date('2021-09-01'),
                lastContact: new Date('2024-12-14'),
                notes: []
            },
            {
                studentId: 'STU005',
                name: 'James Wilson',
                grade: '9th Grade',
                age: 14,
                email: 'james.wilson@school.edu',
                riskLevel: 'low',
                status: 'active',
                assignedCounselor: 'Mr. Michael Chen',
                enrollmentDate: new Date('2023-09-01'),
                lastContact: null,
                notes: []
            }
        ];

        await Student.insertMany(students);
        console.log('✅ Successfully seeded 5 students to MongoDB');
    } catch (error) {
        console.error('❌ Error seeding students:', error.message);
    }
}

module.exports = { seedStudents };
