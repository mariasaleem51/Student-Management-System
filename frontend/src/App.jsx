
import { useEffect, useState } from 'react'
import './App.css'

const emptyForm = { name: '', email: '', department: 'Computer Science', status: 'Active' }
const API_URL = `${import.meta.env.VITE_API_URL || '/api'}/students`

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load students')
        return response.json()
      })
      .then(setStudents)
      .catch(() => setNotice('Backend is unavailable. Start the backend server.'))
  }, [])

  const departments = new Set(students.map((student) => student.department)).size
  const activeStudents = students.filter((student) => student.status === 'Active').length

  const navigate = (page) => {
    setActivePage(page)
    setNotice('')
  }

  const handleAddStudent = async (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    if (!name || !email) {
      setNotice('Please enter both name and email.')
      return
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        name,
        email,
        department: form.department,
        status: form.status,
        }),
      })
      const savedStudent = await response.json()
      if (!response.ok) throw new Error(savedStudent.message || 'Could not add student')

      setStudents((current) => [savedStudent, ...current])
      setForm(emptyForm)
      setNotice(`${name} was added successfully.`)
    } catch (error) {
      setNotice(error.message)
    }
  }

  const deleteStudent = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Could not delete student')
      setStudents((current) => current.filter((student) => student._id !== id))
    } catch (error) {
      setNotice(error.message)
    }
  }

  const filteredStudents = students.filter((student) => {
    const query = search.toLowerCase().trim()
    return !query || [student.studentId, student.name, student.email, student.department]
      .some((value) => value.toLowerCase().includes(query))
  })

  const menuItems = [
    { id: 'dashboard', icon: '⌂', label: 'Dashboard' },
    { id: 'add', icon: '＋', label: 'Add Student' },
    { id: 'students', icon: '♟', label: 'View Students' },
    { id: 'search', icon: '⌕', label: 'Search Student' },
  ]

  const renderDashboard = () => (
    <>
      <header className="page-header">
        <div>
          <span className="eyebrow">ADMIN PORTAL</span>
          <h1>Student Management System</h1>
          <p>Welcome to your administration dashboard</p>
        </div>
        <div className="admin-avatar" title="Maria Saleem">MS</div>
      </header>

      <section className="summary-grid" aria-label="Student summary">
        <button className="summary-card" onClick={() => navigate('students')}>
          <div className="card-icon blue">👥</div>
          <div><span>Total Students</span><strong>{students.length}</strong></div>
          <span className="card-arrow">→</span>
        </button>
        <button className="summary-card" onClick={() => navigate('students')}>
          <div className="card-icon purple">▦</div>
          <div><span>Departments</span><strong>{departments}</strong></div>
          <span className="card-arrow">→</span>
        </button>
        <button className="summary-card" onClick={() => navigate('students')}>
          <div className="card-icon green">✓</div>
          <div><span>Active Students</span><strong>{activeStudents}</strong></div>
          <span className="card-arrow">→</span>
        </button>
      </section>

      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="welcome-icon">👋</span>
          <div>
            <h2>Welcome back, Maria Saleem!</h2>
            <p>Manage student records, departments, and enrollment status from one place.</p>
          </div>
        </div>
        <button className="primary-button" onClick={() => navigate('add')}>＋ Add New Student</button>
      </section>

      <section className="recent-section">
        <div className="section-heading">
          <h2>Recent Students</h2>
          <button className="text-button" onClick={() => navigate('students')}>View all →</button>
        </div>
        <div className="student-grid">
          {students.slice(0, 4).map((student) => (
            <article className="student-mini-card" key={student._id}>
              <div className="student-avatar">{student.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div>
              <div><strong>{student.name}</strong><span>{student.department}</span></div>
              <span className="status-dot" title={student.status} />
            </article>
          ))}
        </div>
      </section>
    </>
  )

  const renderAddStudent = () => (
    <>
      <header className="page-header"><div><span className="eyebrow">STUDENT RECORDS</span><h1>Add New Student</h1><p>Enter the student information below</p></div></header>
      <section className="form-panel">
        {notice && <div className="notice">{notice}</div>}
        <form onSubmit={handleAddStudent}>
          <label>Full Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Student full name" /></label>
          <label>Email Address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="student@school.edu" /></label>
          <label>Department<select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}>
            <option>Computer Science</option><option>Business</option><option>Engineering</option><option>Arts</option>
          </select></label>
          <label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
            <option>Active</option><option>Inactive</option>
          </select></label>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={() => navigate('dashboard')}>Cancel</button>
            <button type="submit" className="primary-button">Save Student</button>
          </div>
        </form>
      </section>
    </>
  )

  const renderStudentTable = () => (
    <>
      <header className="page-header">
        <div><span className="eyebrow">STUDENT DIRECTORY</span><h1>{activePage === 'search' ? 'Search Students' : 'View Students'}</h1><p>{filteredStudents.length} student records found</p></div>
        <button className="primary-button" onClick={() => navigate('add')}>＋ Add Student</button>
      </header>
      {(activePage === 'search') && (
        <div className="search-box"><span>⌕</span><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, ID, email, or department..." /></div>
      )}
      <section className="table-panel">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Student ID</th><th>Department</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td><div className="table-person"><div className="student-avatar small">{student.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div><div><strong>{student.name}</strong><span>{student.email}</span></div></div></td>
                  <td>{student.studentId}</td><td>{student.department}</td>
                  <td><span className={`status ${student.status.toLowerCase()}`}>{student.status}</span></td>
                  <td><button className="delete-button" onClick={() => deleteStudent(student._id)} title={`Delete ${student.name}`}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && <div className="empty-state"><span>⌕</span><h3>No students found</h3><p>Try another name or department.</p></div>}
        </div>
      </section>
    </>
  )

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">SM</div><div><strong>Student MS</strong><span>Admin Portal</span></div></div>
        <nav aria-label="Main navigation">
          {menuItems.map((item) => (
            <button key={item.id} className={`nav-item ${activePage === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}>
              <span className="nav-icon">{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-profile"><div className="profile-avatar">MS</div><div><strong>Maria Saleem</strong><span>Administrator</span></div></div>
      </aside>
      <main className="main-content">
        {activePage === 'dashboard' && renderDashboard()}
        {activePage === 'add' && renderAddStudent()}
        {(activePage === 'students' || activePage === 'search') && renderStudentTable()}
      </main>
    </div>
  )
}

export default App
