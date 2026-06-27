// YearlyCalendarView.js
import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

// import '@fullcalendar/common/main.css';
// import '@fullcalendar/daygrid/main.css';

const YearlyCalendarView = ({ events, handleDateClick }) => {
  const year = new Date().getFullYear();
  const months = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(2025, i+1, 1);
    return date.toISOString().split('T')[0];
  });  

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      padding: '20px', minWidth: '1200px',
    }}>
      {months.map((startStr, index) => (
        <div key={index}>
          <h4 style={{ textAlign: 'center' }}>
            {new Date(startStr).toLocaleString('default', { month: 'long' })}
          </h4>
          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            headerToolbar={false}
            initialDate={startStr}
            events={events}
            dateClick={handleDateClick}
            height="auto"
          />
        </div>
      ))}
    </div>
  );
};

export default YearlyCalendarView;
