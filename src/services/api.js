const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

// Simulate API calls with delays (for consistency with mockApi)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Auth
  loginAdmin: async (username, password) => {
    await delay(500);
    const response = await fetch(`${API_BASE}/auth/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return await response.json();
  },

  loginStudent: async (email, password) => {
    await delay(500);
    const response = await fetch(`${API_BASE}/auth/student/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return await response.json();
  },

  // Events
  getEvents: async () => {
    await delay(300);
    const response = await fetch(`${API_BASE}/events`);
    return await response.json();
  },

  getEventById: async (eventId) => {
    await delay(200);
    const response = await fetch(`${API_BASE}/events/${eventId}`);
    return await response.json();
  },

  createEvent: async (eventData) => {
    await delay(400);
    const response = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventData)
    });
    return await response.json();
  },

  updateEvent: async (eventId, eventData) => {
    await delay(400);
    const response = await fetch(`${API_BASE}/events/${eventId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventData)
    });
    return await response.json();
  },

  deleteEvent: async (eventId) => {
    await delay(300);
    const response = await fetch(`${API_BASE}/events/${eventId}`, {
      method: 'DELETE'
    });
    return await response.json();
  },

  // Registrations
  getRegistrations: async (eventId) => {
    await delay(300);
    const response = await fetch(`${API_BASE}/registrations?eventId=${eventId}`);
    return await response.json();
  },

  getRegistrationsByStudent: async (studentId) => {
    await delay(300);
    const response = await fetch(`${API_BASE}/registrations/student/${studentId}`);
    return await response.json();
  },

  createRegistration: async (registrationData) => {
    await delay(400);
    const response = await fetch(`${API_BASE}/registrations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registrationData)
    });
    return await response.json();
  },

  updateAttendance: async (registrationId, attended) => {
    await delay(300);
    const response = await fetch(`${API_BASE}/registrations/${registrationId}/attendance`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ attended })
    });
    return await response.json();
  },

  // Certificates
  generateCertificate: async (certificateData) => {
    await delay(500);
    const response = await fetch(`${API_BASE}/certificates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(certificateData)
    });
    return await response.json();
  },

  getCertificates: async (studentId) => {
    await delay(300);
    const response = await fetch(`${API_BASE}/certificates/student/${studentId}`);
    return await response.json();
  }
};
