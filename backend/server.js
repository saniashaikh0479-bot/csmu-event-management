const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data storage (same as mockApi initial data)
let events = [
  {
    id: 1,
    name: 'Inter-College Cricket Tournament',
    date: '2025-05-15',
    venue: 'College Ground',
    teamSize: 11,
    maxTeams: 8,
    registeredTeams: 6,
    deadline: '2025-05-10',
    rules: 'Each team must have 11 players. Matches will be played in T20 format.',
    contact: 'sports_admin@college.edu',
    type: 'sports',
    status: 'active',
    createdAt: '2025-04-20T10:00:00Z'
  },
  {
    id: 2,
    name: 'Dance Competition',
    date: '2025-05-20',
    venue: 'Auditorium',
    teamSize: 5,
    maxTeams: 12,
    registeredTeams: 8,
    deadline: '2025-05-15',
    rules: 'Groups of 3-5 members. Performance time: 5-7 minutes.',
    contact: 'cultural@college.edu',
    type: 'cultural',
    status: 'active',
    createdAt: '2025-04-22T14:00:00Z'
  },
  {
    id: 3,
    name: 'Tech Hackathon',
    date: '2025-06-01',
    venue: 'Computer Lab',
    teamSize: 4,
    maxTeams: 20,
    registeredTeams: 15,
    deadline: '2025-05-25',
    rules: 'Teams of 2-4 members. 24-hour coding challenge.',
    contact: 'tech@college.edu',
    type: 'technical',
    status: 'active',
    createdAt: '2025-04-25T09:00:00Z'
  },
  {
    id: 4,
    name: 'Workshop on AI',
    date: '2025-05-18',
    venue: 'Seminar Hall A',
    teamSize: 1,
    maxTeams: 50,
    registeredTeams: 35,
    deadline: '2025-05-15',
    rules: 'Individual registration only. Certificate provided.',
    contact: 'academic@college.edu',
    type: 'workshop',
    status: 'active',
    createdAt: '2025-04-26T11:00:00Z'
  }
];

let registrations = [
  {
    id: 1,
    eventId: 1,
    studentId: 'STU001',
    teamName: 'Thunderbolts',
    captainName: 'Rahul Sharma',
    members: ['Rahul Sharma', 'Amit Patel', 'Vikram Singh', 'Suresh Kumar', 'Rajesh Verma', 'Deepak Yadav', 'Sunil Mehta', 'Anil Joshi', 'Prakash Reddy', 'Mahesh Desai', 'Karan Thakur'],
    department: 'Computer Science',
    contact: '9876543210',
    attended: false,
    registeredAt: '2025-04-28T10:30:00Z'
  },
  {
    id: 2,
    eventId: 2,
    studentId: 'STU002',
    teamName: 'Rhythm Makers',
    captainName: 'Priya Gupta',
    members: ['Priya Gupta', 'Neha Singh', 'Anita Verma', 'Kavita Rao', 'Pooja Sharma'],
    department: 'Electronics',
    contact: '9876543211',
    performanceType: 'Group Dance',
    songName: 'Nagada Sang Dhol',
    attended: false,
    registeredAt: '2025-04-28T11:00:00Z'
  }
];

let certificates = [
  {
    id: 1,
    eventId: 1,
    studentId: 'STU001',
    type: 'participation',
    issuedAt: '2025-05-16T00:00:00Z'
  }
];

const admins = [
  { id: 1, username: 'sports_admin', password: 'admin123', name: 'Sports Coordinator', role: 'admin' },
  { id: 2, username: 'cultural_admin', password: 'admin123', name: 'Cultural Head', role: 'admin' }
];

const students = [
  { id: 'STU001', email: 'rahul@college.edu', password: 'student123', name: 'Rahul Sharma', department: 'Computer Science', role: 'student' },
  { id: 'STU002', email: 'priya@college.edu', password: 'student123', name: 'Priya Gupta', department: 'Electronics', role: 'student' }
];

// ============ AUTH ROUTES ============

app.post('/api/auth/admin/login', (req, res) => {
  const { username, password } = req.body;
  const admin = admins.find(a => a.username === username && a.password === password);
  if (admin) {
    const { password: _, ...adminWithoutPassword } = admin;
    res.json({ success: true, user: adminWithoutPassword });
  } else {
    res.json({ success: false, error: 'Invalid credentials' });
  }
});

app.post('/api/auth/student/login', (req, res) => {
  const { email, password } = req.body;
  const student = students.find(s => s.email === email && s.password === password);
  if (student) {
    const { password: _, ...studentWithoutPassword } = student;
    res.json({ success: true, user: studentWithoutPassword });
  } else {
    res.json({ success: false, error: 'Invalid credentials' });
  }
});

// ============ EVENT ROUTES ============

app.get('/api/events', (req, res) => {
  res.json({ success: true, data: events });
});

app.get('/api/events/:id', (req, res) => {
  const event = events.find(e => e.id === parseInt(req.params.id));
  if (event) {
    res.json({ success: true, data: event });
  } else {
    res.json({ success: false, error: 'Event not found' });
  }
});

app.post('/api/events', (req, res) => {
  const newEvent = { ...req.body, id: Date.now(), createdAt: new Date().toISOString(), registeredTeams: 0 };
  events.push(newEvent);
  res.json({ success: true, data: newEvent });
});

app.put('/api/events/:id', (req, res) => {
  const index = events.findIndex(e => e.id === parseInt(req.params.id));
  if (index !== -1) {
    events[index] = { ...events[index], ...req.body };
    res.json({ success: true, data: events[index] });
  } else {
    res.json({ success: false, error: 'Event not found' });
  }
});

app.delete('/api/events/:id', (req, res) => {
  const index = events.findIndex(e => e.id === parseInt(req.params.id));
  if (index !== -1) {
    events.splice(index, 1);
    res.json({ success: true });
  } else {
    res.json({ success: false, error: 'Event not found' });
  }
});

// ============ REGISTRATION ROUTES ============

app.get('/api/registrations', (req, res) => {
  const { eventId } = req.query;
  if (eventId) {
    const eventRegistrations = registrations.filter(r => r.eventId === parseInt(eventId));
    res.json({ success: true, data: eventRegistrations });
  } else {
    res.json({ success: true, data: registrations });
  }
});

app.get('/api/registrations/student/:studentId', (req, res) => {
  const studentRegistrations = registrations.filter(r => r.studentId === req.params.studentId);
  res.json({ success: true, data: studentRegistrations });
});

app.post('/api/registrations', (req, res) => {
  const newRegistration = { ...req.body, id: Date.now(), registeredAt: new Date().toISOString(), attended: false };
  registrations.push(newRegistration);
  
  // Update event registered count
  const eventIndex = events.findIndex(e => e.id === newRegistration.eventId);
  if (eventIndex !== -1) {
    events[eventIndex].registeredTeams++;
  }
  
  res.json({ success: true, data: newRegistration });
});

app.put('/api/registrations/:id/attendance', (req, res) => {
  const { attended } = req.body;
  const index = registrations.findIndex(r => r.id === parseInt(req.params.id));
  if (index !== -1) {
    registrations[index].attended = attended;
    res.json({ success: true, data: registrations[index] });
  } else {
    res.json({ success: false, error: 'Registration not found' });
  }
});

// ============ CERTIFICATE ROUTES ============

app.get('/api/certificates/student/:studentId', (req, res) => {
  const studentCertificates = certificates.filter(c => c.studentId === req.params.studentId);
  res.json({ success: true, data: studentCertificates });
});

app.post('/api/certificates', (req, res) => {
  const newCertificate = { ...req.body, id: Date.now(), issuedAt: new Date().toISOString() };
  certificates.push(newCertificate);
  res.json({ success: true, data: newCertificate });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
