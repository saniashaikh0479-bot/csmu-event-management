import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import Card from '../components/Card';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    venue: '',
    teamSize: '',
    maxTeams: '',
    deadline: '',
    type: 'sports',
    rules: '',
    contact: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const eventData = {
        ...formData,
        teamSize: parseInt(formData.teamSize),
        maxTeams: parseInt(formData.maxTeams),
        registeredTeams: 0,
        status: 'active'
      };
      
      const response = await api.createEvent(eventData);
      if (response.success) {
        navigate('/admin-dashboard');
      }
    } catch (error) {
      console.error('Error creating event:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-56 p-4">
          <div className="mb-4">
            <h1 className="text-2xl font-semibold text-gray-900">Create New Event</h1>
            <p className="text-gray-600 text-sm mt-1">Fill in the details to create a new event</p>
          </div>

          <Card className="max-w-3xl">
            <Card.Header>
              <h2 className="text-lg font-semibold text-gray-900">Event Information</h2>
            </Card.Header>
            <Card.Body>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Event Name"
                    placeholder="Enter event name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />

                  <Select
                    label="Event Type"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    required
                  >
                    <option value="sports">Sports</option>
                    <option value="cultural">Cultural</option>
                    <option value="technical">Technical</option>
                    <option value="workshop">Workshop</option>
                  </Select>

                  <Input
                    label="Event Date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />

                  <Input
                    label="Venue"
                    placeholder="Enter venue"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    required
                  />

                  <Input
                    label="Team Size"
                    type="number"
                    placeholder="Number of members per team"
                    value={formData.teamSize}
                    onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                    required
                  />

                  <Input
                    label="Maximum Teams"
                    type="number"
                    placeholder="Maximum number of teams"
                    value={formData.maxTeams}
                    onChange={(e) => setFormData({ ...formData, maxTeams: e.target.value })}
                    required
                  />

                  <Input
                    label="Registration Deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    required
                  />

                  <Input
                    label="Contact Email"
                    type="email"
                    placeholder="contact@college.edu"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rules & Guidelines
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-gray-500 transition-colors min-h-[100px]"
                    placeholder="Enter event rules and guidelines"
                    value={formData.rules}
                    onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
                    required
                  />
                </div>

                <div className="flex justify-end space-x-4 pt-4 border-t border-gray-300">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate('/admin-dashboard')}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Event'}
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

export default CreateEvent;
