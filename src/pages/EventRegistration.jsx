import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const EventRegistration = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [isSports, setIsSports] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    teamName: '',
    captainName: '',
    members: '',
    department: '',
    contact: '',
    performanceType: '',
    songName: ''
  });

  useEffect(() => {
    loadEvent();
  }, [eventId]);

  const loadEvent = async () => {
    const response = await api.getEventById(parseInt(eventId));
    if (response.success) {
      setEvent(response.data);
      setIsSports(response.data.type === 'sports');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const memberList = formData.members.split(',').map(m => m.trim()).filter(m => m);
      
      const registrationData = {
        eventId: parseInt(eventId),
        studentId: user.id,
        teamName: formData.teamName,
        captainName: formData.captainName,
        members: memberList,
        department: formData.department,
        contact: formData.contact,
        performanceType: formData.performanceType,
        songName: formData.songName
      };

      const response = await api.createRegistration(registrationData);
      if (response.success) {
        navigate('/student-dashboard');
      }
    } catch (error) {
      console.error('Error registering:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading event details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-56 p-4">
          <div className="mb-4">
            <h1 className="text-2xl font-semibold text-gray-900">Register for Event</h1>
            <p className="text-gray-600 text-sm mt-1">{event.name}</p>
          </div>

          <Card className="max-w-3xl">
            <Card.Header>
              <h2 className="text-lg font-semibold text-gray-900">Event Details</h2>
            </Card.Header>
            <Card.Body>
              <div className="mb-4 p-3 bg-gray-50 border border-gray-300">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Event Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <span className="ml-2 font-medium text-gray-900">{event.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Venue:</span>
                    <span className="ml-2 font-medium text-gray-900">{event.venue}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Team Size:</span>
                    <span className="ml-2 font-medium text-gray-900">{event.teamSize} members</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Deadline:</span>
                    <span className="ml-2 font-medium text-gray-900">{event.deadline}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Team Name"
                  placeholder="Enter team name"
                  value={formData.teamName}
                  onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                  required
                />

                <Input
                  label="Captain Name"
                  placeholder="Enter captain name"
                  value={formData.captainName}
                  onChange={(e) => setFormData({ ...formData, captainName: e.target.value })}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Team Members (comma-separated)
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors min-h-[80px]"
                    placeholder="Member 1, Member 2, Member 3, ..."
                    value={formData.members}
                    onChange={(e) => setFormData({ ...formData, members: e.target.value })}
                    required
                  />
                </div>

                <Input
                  label="Department"
                  placeholder="Enter department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  required
                />

                <Input
                  label="Contact Number"
                  type="tel"
                  placeholder="Enter contact number"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  required
                />

                {!isSports && (
                  <>
                    <Input
                      label="Performance Type"
                      placeholder="e.g., Group Dance, Solo Song, Drama"
                      value={formData.performanceType}
                      onChange={(e) => setFormData({ ...formData, performanceType: e.target.value })}
                    />

                    <Input
                      label="Song/Performance Name"
                      placeholder="Enter song or performance name"
                      value={formData.songName}
                      onChange={(e) => setFormData({ ...formData, songName: e.target.value })}
                    />
                  </>
                )}

                <div className="flex justify-end space-x-4 pt-4 border-t border-gray-300">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate('/student-dashboard')}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Registering...' : 'Submit Registration'}
                  </Button>
                </div>
              </form>
            </Card.Body>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default EventRegistration;
