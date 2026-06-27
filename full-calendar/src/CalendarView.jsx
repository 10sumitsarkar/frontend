// CalendarView.js
import React, { useRef, useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import multiMonthPlugin from '@fullcalendar/multimonth';

const CalendarView = () => {
  const calendarRef = useRef(null);
  const [currentView, setCurrentView] = useState('month');
  const [events, setEvents] = useState([
    { title: 'Sample Event', start: new Date().toISOString().split('T')[0], 
      extendedProps: {
        stockIn: 25, velocity: 7
      } 
    },
    { title: 'Production Order', start: new Date("April 1, 2025").toISOString().split('T')[0], 
      extendedProps: {
        stockIn: 25, velocity: 7
      } 
    },
    { title: 'Shipment ready', start: new Date("April 3, 2025").toISOString().split('T')[0], 
      extendedProps: {
        stockIn: 25, velocity: 7
      } 
    },
    { title: '3PL Shipment Arrival', start: new Date("April 5, 2025").toISOString().split('T')[0], 
      extendedProps: {
        stockIn: 25, velocity: 7
      } 
    },
    { title: 'Shipment to Dispatch', start: new Date("April 8, 2025").toISOString().split('T')[0], 
      extendedProps: {
        stockIn: 25, velocity: 7
      } 
    },
  ]);
  

  // const handleDateClick = (info) => {
  //   const title = prompt('Enter a note or event title:');
  //   if (title) {
  //     const newEvent = {
  //       title,
  //       start: info.dateStr,
  //       allDay: info.allDay,
  //     };
  //     setEvents((prev) => [...prev, newEvent]);
  //   }
  // };

  useEffect(() => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      const viewMap = {
        month: 'dayGridMonth',
        week: 'timeGridWeek',
        day: 'timeGridDay',
        year: 'multiMonthYear',
      };
      calendarApi.changeView(viewMap[currentView]);
    }

    const btnClasses = {
      month: 'fc-customMonth-button',
      week: 'fc-customWeek-button',
      day: 'fc-customDay-button',
      year: 'fc-customYear-button',
    };
  
    // Remove "active" from all
    Object.values(btnClasses).forEach(cls => {
      const btn = document.querySelector(`.${cls}`);
      if (btn) btn.classList.remove('active');
    });
  
    // Add "active" to current
    const activeBtn = document.querySelector(`.${btnClasses[currentView]}`);
    if (activeBtn) activeBtn.classList.add('active');

  }, [currentView]);

  return (
    <div style={{ padding: 20, minWidth: 1200 }}>
      <FullCalendar
        ref={calendarRef}
        plugins={[
          dayGridPlugin,
          timeGridPlugin,
          interactionPlugin,
          multiMonthPlugin
        ]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'customMonth,customWeek,customDay,customYear',
        }}
        customButtons={{
          customMonth: {
            text: 'Month',
            click: () => setCurrentView('month'),
          },
          customWeek: {
            text: 'Week',
            click: () => setCurrentView('week'),
          },
          customDay: {
            text: 'Day',
            click: () => setCurrentView('day'),
          },
          customYear: {
            text: 'Year',
            click: () => setCurrentView('year'),
          },
        }}
        views={{
          multiMonthYear: {
            type: 'multiMonth',
            duration: { years: 1 },
            multiMonthMaxColumns: 3, // 👈 Important: 3 months per row
            multiMonthMinWidth: 300,
            titleFormat: { year: 'numeric' },
          },
          timeGridWeek: {
            slotMinTime: '00:00:00',
            slotMaxTime: '00:00:00',
          },
          timeGridDay: {
            slotMinTime: '00:00:00',
            slotMaxTime: '00:00:00',
          },
        }}
        events={events}
        // dateClick={handleDateClick}
        editable
        selectable
        height="auto"
        eventContent={(arg) => {
          const { stockIn, velocity } = arg.event.extendedProps;
          return {
            html: `
              <div class="custom-event">
              <div class="d-flex algn-items-center justify-content-between px-3">
                <p>+${stockIn}</p>
                <p>-${velocity}</p>
              </div>
              <p class="px-3 my-0"><strong>${arg.event.title}</strong></p>
              </div>
            `
          };
        }}
      />
    </div>
  );
};

export default CalendarView;
