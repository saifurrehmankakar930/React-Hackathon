import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock, ArrowLeft, Ticket } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { eventsData } from '../data/events';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [event, setEvent] = useState(null);
  const [ticketsToBook, setTicketsToBook] = useState(1);

  useEffect(() => {
    const foundEvent = eventsData.find(e => e.id === parseInt(id));
    if (foundEvent) {
      setEvent(foundEvent);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  const handleBookTicket = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    // Check if user already booked this event (max 2 tickets per event)
    const existingTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    const userTicketsForEvent = existingTickets.filter(
      t => t.eventId === event.id && t.userId === currentUser.uid
    );

    if (userTicketsForEvent.length >= 2) {
      alert('You can only book maximum 2 tickets for this event');
      return;
    }

    // Check available tickets
    if (ticketsToBook > event.availableTickets) {
      alert('Not enough tickets available');
      return;
    }

    // Create ticket
    const ticket = {
      id: `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      eventId: event.id,
      eventName: event.title,
      userId: currentUser.uid,
      attendeeName: currentUser.email.split('@')[0],
      attendeeEmail: currentUser.email,
      location: event.location,
      date: event.date,
      time: event.time,
      price: event.price,
      bookedAt: new Date().toISOString(),
      validUntil: new Date(new Date(event.date).getTime() + 24 * 60 * 60 * 1000).toISOString(),
      status: 'valid'
    };

    // Save to localStorage
    const updatedTickets = [...existingTickets, ticket];
    localStorage.setItem('tickets', JSON.stringify(updatedTickets));

    // Update event available tickets
    const updatedEvents = eventsData.map(e => 
      e.id === event.id 
        ? { ...e, availableTickets: e.availableTickets - ticketsToBook }
        : e
    );
    localStorage.setItem('events', JSON.stringify(updatedEvents));

    // Navigate to ticket page
    navigate(`/ticket/${ticket.id}`);
  };

  if (!event) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Events
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Event Header */}
          <div className="p-8 border-b border-gray-200">
            <div className="flex justify-between items-start">
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  event.category === 'Conference' ? 'bg-blue-100 text-blue-800' :
                  event.category === 'Workshop' ? 'bg-green-100 text-green-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {event.category}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mt-4">{event.title}</h1>
                <p className="text-gray-600 mt-2">{event.organizer}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-gray-900">
                  ${event.price === 0 ? 'Free' : event.price}
                </div>
                <div className="text-gray-500">per person</div>
              </div>
            </div>
          </div>

          {/* Event Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Description</h3>
                    <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Date</p>
                          <p className="font-medium">{new Date(event.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Time</p>
                          <p className="font-medium">{event.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Location</p>
                          <p className="font-medium">{event.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Available Tickets</p>
                          <p className="font-medium">
                            {event.availableTickets} of {event.totalTickets}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Booking */}
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Book Your Ticket</h3>
                    
                    {event.availableTickets > 0 ? (
                      <>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Number of Tickets (Max 2)
                            </label>
                            <div className="flex items-center space-x-4">
                              <button
                                onClick={() => setTicketsToBook(Math.max(1, ticketsToBook - 1))}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                disabled={ticketsToBook <= 1}
                              >
                                -
                              </button>
                              <span className="text-2xl font-bold">{ticketsToBook}</span>
                              <button
                                onClick={() => setTicketsToBook(Math.min(2, ticketsToBook + 1))}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                disabled={ticketsToBook >= 2 || ticketsToBook >= event.availableTickets}
                              >
                                +
                              </button>
                            </div>
                          </div>

                          <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between text-gray-600 mb-2">
                              <span>Ticket Price</span>
                              <span>${event.price} × {ticketsToBook}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold">
                              <span>Total</span>
                              <span>${event.price * ticketsToBook}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={handleBookTicket}
                          className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center"
                        >
                          <Ticket className="h-5 w-5 mr-2" />
                          {currentUser ? 'Book Now' : 'Login to Book'}
                        </button>
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <div className="text-red-500 mb-4">
                          <Ticket className="h-12 w-12 mx-auto" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">Sold Out!</h4>
                        <p className="text-gray-600">All tickets have been booked for this event</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-medium text-yellow-800 mb-2">Important Notes</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Maximum 2 tickets per user for this event</li>
                      <li>• Tickets are non-refundable</li>
                      <li>• Please arrive 30 minutes before the event</li>
                      <li>• Bring your QR code ticket for entry</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}