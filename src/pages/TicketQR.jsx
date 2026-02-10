import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Download, Share2, Home, Ticket as TicketIcon } from 'lucide-react';
import TicketQRCode from '../components/TicketQRCode';

export default function TicketQR() {
  const { ticketId } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const savedTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    const foundTicket = savedTickets.find(t => t.id === ticketId);
    setTicket(foundTicket);
  }, [ticketId]);

  const handleDownload = () => {
    const element = document.createElement('a');
    const canvas = document.querySelector('canvas');
    if (canvas) {
      element.href = canvas.toDataURL('image/png');
      element.download = `ticket-${ticketId}.png`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  if (!ticket) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <TicketIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ticket Not Found</h2>
          <p className="text-gray-600 mb-6">The ticket you're looking for doesn't exist</p>
          <Link
            to="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Your Ticket is Ready!</h1>
          <p className="text-gray-600">Present this QR code at the event entrance</p>
        </div>

        <div className="mb-8">
          <TicketQRCode ticket={ticket} />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Ticket Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Event Details</h4>
              <div className="space-y-2">
                <div>
                  <div className="font-medium text-gray-900">{ticket.eventName}</div>
                  <div className="text-sm text-gray-600">{ticket.location}</div>
                </div>
                <div className="text-sm">
                  <div className="text-gray-600">
                    Date: {new Date(ticket.date).toLocaleDateString()}
                  </div>
                  <div className="text-gray-600">Time: {ticket.time}</div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Attendee Details</h4>
              <div className="space-y-2">
                <div>
                  <div className="font-medium text-gray-900">{ticket.attendeeName}</div>
                  <div className="text-sm text-gray-600">{ticket.attendeeEmail}</div>
                </div>
                <div className="text-sm">
                  <div className="text-gray-600">Ticket ID: {ticket.id}</div>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    ticket.status === 'valid' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {ticket.status.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={handleDownload}
            className="flex items-center justify-center px-6 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50"
          >
            <Download className="h-5 w-5 mr-2" />
            Download Ticket
          </button>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `Ticket for ${ticket.eventName}`,
                  text: `Check out my ticket for ${ticket.eventName}`,
                  url: window.location.href,
                });
              }
            }}
            className="flex items-center justify-center px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700"
          >
            <Share2 className="h-5 w-5 mr-2" />
            Share Ticket
          </button>
          <Link
            to="/"
            className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
          >
            <Home className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Please arrive 30 minutes before the event starts</p>
          <p className="mt-1">Make sure your phone is charged to show the QR code</p>
        </div>
      </div>
    </div>
  );
}