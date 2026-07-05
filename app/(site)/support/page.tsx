"use client";

import Link from "next/link";
import { useState } from "react";

const mockTickets = [
  { id: "TCK-9281", title: "Printer TM-T88VI not cutting paper", status: "Open", date: "2026-07-01", lastUpdate: "2 hours ago", priority: "High" },
  { id: "TCK-8999", title: "Help configuring TicketBAI integration", status: "In Progress", date: "2026-06-10", lastUpdate: "3 days ago", priority: "Medium" },
  { id: "TCK-9102", title: "Seypos 500W touch screen unresponsive", status: "Resolved", date: "2026-06-15", lastUpdate: "2 weeks ago", priority: "Critical" },
];

export default function SupportTicketsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTickets = mockTickets.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-12 py-12 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-[32px] md:text-[40px] leading-tight font-bold text-primary mb-2">Technical Support</h1>
          <p className="text-[16px] text-on-surface-variant max-w-2xl">Manage your support tickets, check responses from our technicians, or create a new request for your B2B hardware and software.</p>
        </div>
        <button className="bg-secondary text-on-secondary px-6 py-3 rounded-lg font-bold hover:bg-secondary/90 transition-colors shadow-sm flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>
          New Ticket
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input 
            type="text" 
            placeholder="Search tickets by ID or title..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition-all"
          />
        </div>
        <select className="px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none">
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {/* Ticket List */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-surface-container-low border-b border-outline-variant">
              <tr className="text-on-surface-variant text-[14px] font-bold tracking-wide uppercase">
                <th className="py-4 px-6 font-semibold">Ticket ID</th>
                <th className="py-4 px-6 font-semibold">Title</th>
                <th className="py-4 px-6 font-semibold">Status</th>
                <th className="py-4 px-6 font-semibold">Priority</th>
                <th className="py-4 px-6 font-semibold">Created</th>
                <th className="py-4 px-6 font-semibold text-right">Last Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id} className="text-[15px] hover:bg-surface-container-low/30 transition-colors group cursor-pointer">
                  <td className="py-4 px-6 font-mono text-secondary font-medium">
                    <Link href={`/support/${ticket.id}`}>{ticket.id}</Link>
                  </td>
                  <td className="py-4 px-6 text-primary font-medium">
                    <Link href={`/support/${ticket.id}`} className="hover:underline">{ticket.title}</Link>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                      ticket.status === 'Open' ? 'bg-blue-100 text-blue-800' :
                      ticket.status === 'In Progress' ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-on-surface-variant">{ticket.priority}</td>
                  <td className="py-4 px-6 text-on-surface-variant">{ticket.date}</td>
                  <td className="py-4 px-6 text-right text-on-surface-variant text-[13px]">{ticket.lastUpdate}</td>
                </tr>
              ))}
              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                    No tickets found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
