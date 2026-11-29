import 'dotenv/config'
import mongoose from 'mongoose'
import Student from './models/Student.js'

const students = [
  { studentId: 'STU-001', name: 'Ali Hassan', email: 'ali.hassan@school.edu', department: 'Computer Science', status: 'Active' },
  { studentId: 'STU-002', name: 'Sara Khan', email: 'sara.khan@school.edu', department: 'Business', status: 'Active' },
  { studentId: 'STU-003', name: 'Haider Ali', email: 'haider.ali@school.edu', department: 'Engineering', status: 'Active' },
  { studentId: 'STU-004', name: 'Ayesha Malik', email: 'ayesha.malik@school.edu', department: 'Arts', status: 'Active' },
  { studentId: 'STU-005', name: 'Hamza Ahmed', email: 'hamza.ahmed@school.edu', department: 'Computer Science', status: 'Active' },
  { studentId: 'STU-006', name: 'Zoya Iqbal', email: 'zoya.iqbal@school.edu', department: 'Business', status: 'Active' },
  { studentId: 'STU-007', name: 'Usman Sheikh', email: 'usman.sheikh@school.edu', department: 'Engineering', status: 'Active' },
  { studentId: 'STU-008', name: 'Laiba Tariq', email: 'laiba.tariq@school.edu', department: 'Arts', status: 'Active' },
  { studentId: 'STU-009', name: 'Bilal Raza', email: 'bilal.raza@school.edu', department: 'Computer Science', status: 'Active' },
  { studentId: 'STU-010', name: 'Hira Noor', email: 'hira.noor@school.edu', department: 'Business', status: 'Active' },
]

try {
  await mongoose.connect(process.env.MONGO_URI)
  await Student.deleteMany({})
  await Student.insertMany(students)
  console.log(`Seeded ${students.length} students into MongoDB`)
} finally {
  await mongoose.disconnect()
}
