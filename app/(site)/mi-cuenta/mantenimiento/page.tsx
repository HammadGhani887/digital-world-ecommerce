"use client";

import { mockMaintenanceLogs } from "@/lib/mockAccountData";

export default function MaintenancePage() {
  const handleRequestService = () => {
    alert("Redirecting to technical support ticketing system to schedule a maintenance request.");
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      {/* Header Banner */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold mb-1">Maintenance Logs</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Track hardware service requests, routine checkups, and technical inspection reports.</p>
        </div>
        <button 
          onClick={handleRequestService}
          className="bg-secondary text-on-secondary hover:bg-secondary/90 font-bold px-5 py-3 rounded-lg font-label-sm text-label-sm transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">build</span>
          Request Maintenance
        </button>
      </div>

      {/* Logs Timeline */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
        <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">Service & Routine Logs</h2>
        
        <div className="relative border-l-2 border-outline-variant/60 ml-4 pl-6 space-y-8 py-2">
          {mockMaintenanceLogs.map((log) => (
            <div key={log.id} className="relative">
              {/* Dot indicator */}
              <div className={`absolute -left-[35px] top-1.5 w-4 h-4 rounded-full border-2 border-surface-container-lowest flex items-center justify-center ${
                log.status === 'Completed' ? 'bg-green-600' :
                log.status === 'In Progress' ? 'bg-orange-500' : 'bg-blue-500'
              }`}>
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>

              {/* Main Log Card */}
              <div className="border border-outline-variant rounded-xl p-5 bg-surface-container-low/20 flex flex-col gap-4 hover:border-secondary transition-colors">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="font-caption text-caption text-secondary font-semibold uppercase tracking-wider">{log.serviceType} Service</span>
                    <h3 className="font-body-md text-body-md font-bold text-primary">{log.device}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-caption text-caption text-on-surface-variant font-mono">{log.id}</span>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      log.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      log.status === 'In Progress' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                </div>

                <div className="font-body-md text-body-md text-on-surface-variant border-t border-outline-variant/30 pt-3">
                  <p className="italic">"{log.notes}"</p>
                </div>

                <div className="flex flex-wrap justify-between items-center text-xs text-on-surface-variant mt-2 pt-2 border-t border-outline-variant/30">
                  <span>Date: {log.date}</span>
                  <span className="flex items-center gap-1 font-medium text-on-surface">
                    <span className="material-symbols-outlined text-[14px]">engineering</span>
                    Technician: {log.technician}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
