import { useState, useEffect } from 'react';
import { Users, Ticket, CheckCircle, XCircle, Search, Download } from 'lucide-react';
import { eventsData } from '../data/events';

export default function OrganizerDashboard() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [validationInput, setValidationInput] = useState('');

  useEffect(() => {
    const savedTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    setTickets(savedTickets);
    
    if (eventsData.length > 0 && !selectedEvent) {
      setSelectedEvent(eventsData[0]);
    }
  }, []);

  const eventTickets = selectedEvent 
    ? tickets.filter(ticket => ticket.eventId === selectedEvent.id)
    : [];

  const filteredTickets = eventTickets.filter(ticket =>
    ticket.attendeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ticket.attendeeEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ticket.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: eventTickets.length,
    valid: eventTickets.filter(t => t.status === 'valid').length,
    used: eventTickets.filter(t => t.status === 'used').length,
  };

  const validateTicket = () => {
    if (!validationInput.trim()) return;

    const ticketToValidate = tickets.find(t => 
      t.id === validationInput || 
      t.attendeeEmail === validationInput
    );

    if (!ticketToValidate) {
      alert('Ticket not found');
      return;
    }

    if (ticketToValidate.status === 'used') {
      alert('Ticket already used');
      return;
    }

    // Update ticket status
    const updatedTickets = tickets.map(t =>
      t.id === ticketToValidate.id ? { ...t, status: 'used' } : t
    );
    setTickets(updatedTickets);
    localStorage.setItem('tickets', JSON.stringify(updatedTickets));

    alert(`Ticket validated successfully for ${ticketToValidate.attendeeName}`);
    setValidationInput('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Organizer Dashboard</h1>
          <p className="text-gray-600">Manage event attendees and validate tickets</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Event Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Event</h2>
              <div className="space-y-3">
                {eventsData.map(event => (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`w-full text-left p-4 rounded-lg border transition-colors ${
                      selectedEvent?.id === event.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{event.title}</div>
                    <div className="text-sm text-gray-500 mt-1">
                      {eventTickets.filter(t => t.eventId === event.id).length} attendees
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Validation */}
            <div className="bg-white rounded-xl shadow p-6 mt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Validation</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ticket ID or Email
                  </label>
                  <input
                    type="text"
                    value={validationInput}
                    onChange={(e) => setValidationInput(e.target.value)}
                    placeholder="Enter ticket ID or email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={validateTicket}
                  className="w-full px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700"
                >
                  Validate Ticket
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Attendee List */}
          <div className="lg:col-span-2">
            {selectedEvent && (
              <div className="bg-white rounded-xl shadow">
                {/* Event Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{selectedEvent.title}</h2>
                      <p className="text-gray-600">{selectedEvent.organizer}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
                      <div className="text-gray-500">Total Attendees</div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="p-6 border-b border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center">
                        <Ticket className="h-5 w-5 text-blue-600 mr-2" />
                        <span className="text-sm font-medium text-blue-600">Total Tickets</span>
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mt-2">{stats.total}</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        <span className="text-sm font-medium text-green-600">Valid</span>
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mt-2">{stats.valid}</div>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4">
                      <div className="flex items-center">
                        <XCircle className="h-5 w-5 text-red-600 mr-2" />
                        <span className="text-sm font-medium text-red-600">Used</span>
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mt-2">{stats.used}</div>
                    </div>
                  </div>
                </div>

                {/* Search */}
                <div className="p-6 border-b border-gray-200">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Search attendees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Attendee List */}
                <div className="p-6">
                  {filteredTickets.length > 0 ? (
                    <div className="space-y-4">
                      {filteredTickets.map(ticket => (
                        <div key={ticket.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">{ticket.attendeeName}</div>
                            <div className="text-sm text-gray-500">{ticket.attendeeEmail}</div>
                            <div className="text-xs text-gray-400 mt-1">{ticket.id}</div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              ticket.status === 'valid' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {ticket.status}
                            </span>
                            <button
                              onClick={() => {
                                setValidationInput(ticket.id);
                                setTimeout(validateTicket, 100);
                              }}
                              className={`px-4 py-2 text-sm font-medium rounded-lg ${
                                ticket.status === 'valid'
                                  ? 'bg-green-600 text-white hover:bg-green-700'
                                  : 'bg-gray-200 text-gray-700 cursor-not-allowed'
                              }`}
                              disabled={ticket.status === 'used'}
                            >
                              {ticket.status === 'valid' ? 'Validate' : 'Used'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-700 mb-2">No attendees yet</h3>
                      <p className="text-gray-500">No tickets have been booked for this event</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}