import { QRCodeSVG } from 'qrcode.react';
import { Ticket, Calendar, MapPin, User } from 'lucide-react';

export default function TicketQRCode({ ticket }) {
  const qrValue = JSON.stringify({
    ticketId: ticket.id,
    eventId: ticket.eventId,
    userId: ticket.userId,
    eventName: ticket.eventName,
    attendeeName: ticket.attendeeName,
  });

  return (
    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <Ticket className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Your Ticket</h2>
        <p className="text-gray-600">Scan QR code for entry</p>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 shadow-inner">
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-200">
            <QRCodeSVG 
              value={qrValue} 
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Ticket className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm text-gray-500">Ticket ID</p>
              <p className="font-mono font-bold text-gray-800">{ticket.id}</p>
            </div>
          </div>

          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm text-gray-500">Event</p>
              <p className="font-bold text-gray-800">{ticket.eventName}</p>
            </div>
          </div>

          <div className="flex items-center">
            <MapPin className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-gray-800">{ticket.location}</p>
            </div>
          </div>

          <div className="flex items-center">
            <User className="h-5 w-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm text-gray-500">Attendee</p>
              <p className="font-medium text-gray-800">{ticket.attendeeName}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-sm text-gray-500">
          Valid until: {new Date(ticket.validUntil).toLocaleDateString()}
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Please present this ticket at the venue
        </p>
      </div>
    </div>
  );
}