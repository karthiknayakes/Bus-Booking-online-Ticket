import { useEffect, useState } from 'react';

const PaymentSuccessPage = () => {
  const [ticket, setTicket] = useState({});

  useEffect(() => {
    const receipt = JSON.parse(localStorage.getItem('paymentReceipt') || '{}');
    const bookingReceipt = JSON.parse(localStorage.getItem('bookingReceipt') || '{}');
    setTicket({
      ...receipt,
      ...bookingReceipt,
      pnr: bookingReceipt.pnr || `PNR${Math.floor(100000 + Math.random() * 900000)}`,
      ticketNumber: bookingReceipt.ticketNumber || `TCK${Math.floor(100000 + Math.random() * 900000)}`
    });
  }, []);

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([`Ticket: ${ticket.ticketNumber}\nPNR: ${ticket.pnr}\nTotal Paid: ₹${ticket.amount}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'bus-ticket.txt';
    document.body.appendChild(element);
    element.click();
  };

  const handlePrint = () => window.print();

  return (
    <div className="page success-page">
      <div className="confirmation-card">
        <h1>Booking Confirmed</h1>
        <p>Your ticket has been successfully booked.</p>
        <div className="ticket-details">
          <p><strong>PNR:</strong> {ticket.pnr}</p>
          <p><strong>Ticket No:</strong> {ticket.ticketNumber}</p>
          <p><strong>Amount Paid:</strong> ₹{ticket.amount}</p>
        </div>
        <div className="action-buttons">
          <button className="button button-secondary" onClick={handleDownload}>Download Ticket</button>
          <button className="button button-primary" onClick={handlePrint}>Print Ticket</button>
        </div>
        <p className="mock-email">Ticket sent to email (mock): {ticket.passenger?.email || 'user@example.com'}</p>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
