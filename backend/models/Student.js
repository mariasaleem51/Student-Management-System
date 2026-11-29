import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    department: {
      type: String,
      required: true,
      enum: ['Computer Science', 'Business', 'Engineering', 'Arts'],
    },
    status: { type: String, required: true, enum: ['Active', 'Inactive'], default: 'Active' },
  },
  { timestamps: true }
)

const Student = mongoose.model('Student', studentSchema)

export default Student
