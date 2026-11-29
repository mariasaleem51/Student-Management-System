import Student from '../models/Student.js'

export const getStudents = async (req, res, next) => {
  try {
    const { search } = req.query
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { department: { $regex: search, $options: 'i' } },
            { studentId: { $regex: search, $options: 'i' } },
          ],
        }
      : {}

    const students = await Student.find(filter).sort({ createdAt: -1 })
    res.json(students)
  } catch (error) {
    next(error)
  }
}

export const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id)
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (error) {
    next(error)
  }
}

export const createStudent = async (req, res, next) => {
  try {
    const count = await Student.countDocuments()
    const studentId = `STU-${String(count + 1).padStart(3, '0')}`
    const student = await Student.create({ ...req.body, studentId })
    res.status(201).json(student)
  } catch (error) {
    next(error)
  }
}

export const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (error) {
    next(error)
  }
}

export const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id)
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json({ message: 'Student deleted successfully' })
  } catch (error) {
    next(error)
  }
}
