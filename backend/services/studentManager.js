// Student Management Service with MongoDB
const Student = require('../models/Student');
const Contact = require('../models/Contact');
const { seedStudents } = require('../database/seedData');

class StudentManager {
    constructor() {
        this.initializeData();
    }

    async initializeData() {
        // Seed initial data if needed
        await seedStudents();
    }

    // Get all students with filters
    async getAllStudents(filters = {}) {
        try {
            let query = {};

            // Apply filters
            if (filters.riskLevel) {
                query.riskLevel = filters.riskLevel;
            }
            if (filters.grade) {
                query.grade = filters.grade;
            }
            if (filters.status) {
                query.status = filters.status;
            }
            if (filters.search) {
                query.$or = [
                    { name: { $regex: filters.search, $options: 'i' } },
                    { email: { $regex: filters.search, $options: 'i' } },
                    { studentId: { $regex: filters.search, $options: 'i' } }
                ];
            }

            const students = await Student.find(query).lean();

            // Add incident and contact counts
            const studentsWithCounts = await Promise.all(students.map(async (student) => {
                const contactCount = await Contact.countDocuments({ studentId: student.studentId });
                return {
                    ...student,
                    id: student.studentId,
                    incidentCount: await this.getStudentIncidentCount(student.studentId),
                    contactCount
                };
            }));

            return studentsWithCounts;
        } catch (error) {
            console.error('Error fetching students:', error);
            return [];
        }
    }

    // Get student by ID
    async getStudentById(studentId) {
        try {
            const student = await Student.findOne({ studentId }).lean();
            if (!student) return null;

            const contactCount = await Contact.countDocuments({ studentId });

            return {
                ...student,
                id: student.studentId,
                incidentCount: await this.getStudentIncidentCount(studentId),
                contactCount
            };
        } catch (error) {
            console.error('Error fetching student:', error);
            return null;
        }
    }

    // Get student's incident count
    async getStudentIncidentCount(studentId) {
        // This will be integrated with incidentManager
        // For now, return mock data
        const mockCounts = {
            'STU001': 5,
            'STU002': 2,
            'STU003': 1,
            'STU004': 8,
            'STU005': 0
        };
        return mockCounts[studentId] || 0;
    }

    // Log a contact
    async logContact(studentId, contactData) {
        try {
            const student = await Student.findOne({ studentId });
            if (!student) {
                throw new Error('Student not found');
            }

            const contact = new Contact({
                contactId: `CONTACT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                studentId,
                type: contactData.type,
                counselor: contactData.counselor,
                duration: contactData.duration || null,
                notes: contactData.notes || '',
                status: 'completed'
            });

            await contact.save();

            // Update last contact date
            student.lastContact = new Date();
            await student.save();

            return contact;
        } catch (error) {
            console.error('Error logging contact:', error);
            throw error;
        }
    }

    // Get student's contact history
    async getContactHistory(studentId) {
        try {
            const contacts = await Contact.find({ studentId }).sort({ timestamp: -1 }).lean();
            return contacts.map(contact => ({
                ...contact,
                id: contact.contactId
            }));
        } catch (error) {
            console.error('Error fetching contact history:', error);
            return [];
        }
    }

    // Add counselor note to student
    async addNote(studentId, noteData) {
        try {
            const student = await Student.findOne({ studentId });
            if (!student) {
                throw new Error('Student not found');
            }

            const note = {
                id: `NOTE_${Date.now()}`,
                counselor: noteData.counselor,
                content: noteData.content,
                timestamp: new Date(),
                type: noteData.type || 'general'
            };

            student.notes.push(note);
            await student.save();

            return note;
        } catch (error) {
            console.error('Error adding note:', error);
            throw error;
        }
    }

    // Get student timeline (incidents + contacts + notes)
    async getStudentTimeline(studentId) {
        try {
            const student = await Student.findOne({ studentId }).lean();
            if (!student) {
                throw new Error('Student not found');
            }

            const contacts = await Contact.find({ studentId }).lean();

            // Combine all events
            const timeline = [];

            // Add contacts
            contacts.forEach(contact => {
                timeline.push({
                    type: 'contact',
                    timestamp: contact.timestamp,
                    data: contact
                });
            });

            // Add notes
            student.notes.forEach(note => {
                timeline.push({
                    type: 'note',
                    timestamp: note.timestamp,
                    data: note
                });
            });

            // Sort by timestamp (newest first)
            timeline.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

            return timeline;
        } catch (error) {
            console.error('Error fetching timeline:', error);
            return [];
        }
    }

    // Update student risk level
    async updateRiskLevel(studentId, newRiskLevel) {
        try {
            const student = await Student.findOneAndUpdate(
                { studentId },
                { riskLevel: newRiskLevel },
                { new: true }
            );

            if (!student) {
                throw new Error('Student not found');
            }

            return student;
        } catch (error) {
            console.error('Error updating risk level:', error);
            throw error;
        }
    }

    // Get statistics
    async getStatistics() {
        try {
            const students = await Student.find().lean();

            const stats = {
                total: students.length,
                byRiskLevel: {
                    critical: students.filter(s => s.riskLevel === 'critical').length,
                    high: students.filter(s => s.riskLevel === 'high').length,
                    medium: students.filter(s => s.riskLevel === 'medium').length,
                    low: students.filter(s => s.riskLevel === 'low').length
                },
                byGrade: students.reduce((acc, s) => {
                    acc[s.grade] = (acc[s.grade] || 0) + 1;
                    return acc;
                }, {}),
                recentContacts: students.filter(s => {
                    if (!s.lastContact) return false;
                    const daysSince = (Date.now() - new Date(s.lastContact).getTime()) / (1000 * 60 * 60 * 24);
                    return daysSince <= 7;
                }).length
            };

            return stats;
        } catch (error) {
            console.error('Error fetching statistics:', error);
            return {
                total: 0,
                byRiskLevel: { critical: 0, high: 0, medium: 0, low: 0 },
                byGrade: {},
                recentContacts: 0
            };
        }
    }
}

// Export singleton instance
const studentManager = new StudentManager();
module.exports = studentManager;
