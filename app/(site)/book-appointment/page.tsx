"use client";

import { useState } from "react";

export default function BookAppointmentPage() {
  const [selectedDate, setSelectedDate] = useState<number | null>(15);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const times = ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM", "05:00 PM"];

  return (
    <div className="flex-grow w-full max-w-[1000px] mx-auto px-4 md:px-8 py-12 flex flex-col gap-10">
      <div className="text-center">
        <h1 className="text-[36px] font-bold text-primary mb-4">Book a Technician</h1>
        <p className="text-[16px] text-on-surface-variant max-w-2xl mx-auto">Schedule an on-site visit or remote assistance session with our certified POS technicians.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Calendar Column */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <h2 className="text-[20px] font-bold text-primary mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">calendar_month</span>
            Select Date (July 2026)
          </h2>
          
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-[12px] font-bold text-on-surface-variant">
            <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center">
            {/* Blank days for padding */}
            <div className="p-2"></div>
            <div className="p-2"></div>
            <div className="p-2"></div>
            
            {/* Days */}
            {Array.from({length: 31}, (_, i) => i + 1).map(day => (
              <button 
                key={day}
                onClick={() => setSelectedDate(day)}
                disabled={day < 14}
                className={`p-2 rounded-full w-10 h-10 mx-auto flex items-center justify-center text-[14px] font-medium transition-colors ${
                  selectedDate === day 
                    ? "bg-secondary text-on-secondary" 
                    : day < 14 
                      ? "text-outline-variant cursor-not-allowed" 
                      : "hover:bg-secondary-container hover:text-on-secondary-container"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Time and Details Column */}
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h2 className="text-[20px] font-bold text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">schedule</span>
              Select Time
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {times.map(time => (
                <button 
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-lg border font-bold text-[14px] transition-colors ${
                    selectedTime === time
                      ? "bg-secondary text-on-secondary border-secondary"
                      : "bg-transparent border-outline-variant text-on-surface hover:border-secondary"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h2 className="text-[20px] font-bold text-primary mb-4">Service Type</h2>
            <div className="flex flex-col gap-3 mb-6">
              <label className="flex items-center gap-3 p-3 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container-low transition-colors">
                <input type="radio" name="service" defaultChecked className="w-4 h-4 text-secondary accent-secondary" />
                <span className="font-medium text-[15px]">Remote Assistance (Free)</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-outline-variant rounded-lg cursor-pointer hover:bg-surface-container-low transition-colors">
                <input type="radio" name="service" className="w-4 h-4 text-secondary accent-secondary" />
                <span className="font-medium text-[15px]">On-site Visit (Call-out fee applies)</span>
              </label>
            </div>
            
            <button 
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-primary text-on-primary py-4 rounded-lg font-bold text-[16px] hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
