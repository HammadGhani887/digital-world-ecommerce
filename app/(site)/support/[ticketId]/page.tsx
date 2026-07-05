"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

const mockMessages = [
  { id: 1, sender: "customer", text: "Hi, our main printer stopped cutting the paper automatically after printing the receipt. We tried restarting it but the issue persists.", time: "July 1, 09:30 AM", user: "You" },
  { id: 2, sender: "agent", text: "Hello! Sorry to hear that. Could you please check if the cutter blade is physically jammed with any paper scraps? Sometimes small pieces get stuck in the mechanism.", time: "July 1, 10:15 AM", user: "Tech Support (Miguel)" },
  { id: 3, sender: "customer", text: "We checked and there are no visible paper scraps. The blade just doesn't trigger.", time: "July 1, 10:45 AM", user: "You" },
];

export default function TicketDetailPage() {
  const params = useParams();
  const ticketId = params?.ticketId || "TCK-XXXX";
  const [messages, setMessages] = useState(mockMessages);
  const [reply, setReply] = useState("");

  const handleSend = () => {
    if (!reply.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      sender: "customer",
      text: reply,
      time: "Just now",
      user: "You"
    }]);
    setReply("");
  };

  return (
    <div className="flex-grow w-full max-w-[1000px] mx-auto px-4 md:px-8 py-10 flex flex-col gap-6">
      {/* Breadcrumb & Header */}
      <div>
        <Link href="/support" className="text-secondary hover:underline flex items-center gap-1 text-[14px] font-medium mb-4">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Tickets
        </Link>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant pb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-[28px] font-bold text-primary">{ticketId}: Printer TM-T88VI not cutting paper</h1>
              <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-xs font-bold">Open</span>
            </div>
            <p className="text-[14px] text-on-surface-variant">Created on July 1, 2026 • Product: Epson TM-T88VI</p>
          </div>
        </div>
      </div>

      {/* Chat Thread */}
      <div className="flex flex-col gap-6 bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-8 shadow-sm">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === "customer" ? "items-end" : "items-start"}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-[14px] text-primary">{msg.user}</span>
              <span className="text-[12px] text-on-surface-variant">{msg.time}</span>
            </div>
            <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl text-[15px] ${
              msg.sender === "customer" 
                ? "bg-secondary text-on-secondary rounded-tr-sm" 
                : "bg-surface-container-low text-on-surface rounded-tl-sm border border-outline-variant/30"
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Reply Area */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-6 shadow-sm flex flex-col gap-4">
        <label htmlFor="reply" className="font-bold text-primary">Your Reply</label>
        <textarea 
          id="reply"
          rows={4}
          placeholder="Type your message here..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          className="w-full p-4 bg-surface-container-low border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y"
        />
        <div className="flex justify-between items-center">
          <button className="text-on-surface-variant hover:text-primary flex items-center gap-2 text-[14px]">
            <span className="material-symbols-outlined">attach_file</span>
            Attach File
          </button>
          <button 
            onClick={handleSend}
            className="bg-secondary text-on-secondary px-6 py-2.5 rounded-lg font-bold hover:bg-secondary/90 transition-colors shadow-sm flex items-center gap-2"
          >
            Send Message
            <span className="material-symbols-outlined text-[18px]">send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
