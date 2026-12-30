"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./EnquiryDemo.module.css";

type Status = "New" | "Follow-up" | "Completed";
type Enquiry = { id: number; name: string; service: string; status: Status; nextAction: string };
const initialEnquiries: Enquiry[] = [
  { id: 1, name: "Sample enquiry 01", service: "Website", status: "New", nextAction: "Review project notes" },
  { id: 2, name: "Sample enquiry 02", service: "Business tool", status: "Follow-up", nextAction: "Reply with workflow questions" },
  { id: 3, name: "Sample enquiry 03", service: "Web application", status: "Completed", nextAction: "No next action" },
  { id: 4, name: "Sample enquiry 04", service: "Website", status: "New", nextAction: "Check supplied content" },
  { id: 5, name: "Sample enquiry 05", service: "Business tool", status: "Follow-up", nextAction: "Prepare a short scope" },
];
const filters = ["All", "New", "Follow-up", "Completed"] as const;
type Filter = typeof filters[number];
const actionForStatus: Record<Status, string> = {
  New: "Review enquiry",
  "Follow-up": "Send next reply",
  Completed: "No next action",
};

export default function EnquiryDemo({ onClose }: { onClose?: () => void }) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState<Filter>("All");
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (onClose) panelRef.current?.focus(); }, []);

  const counts: Record<Filter, number> = {
    All: enquiries.length,
    New: enquiries.filter((item) => item.status === "New").length,
    "Follow-up": enquiries.filter((item) => item.status === "Follow-up").length,
    Completed: enquiries.filter((item) => item.status === "Completed").length,
  };
  const visible = filter === "All" ? enquiries : enquiries.filter((item) => item.status === filter);

  function changeStatus(id: number, status: Status) {
    setEnquiries((current) => current.map((item) => item.id === id ? { ...item, status, nextAction: actionForStatus[status] } : item));
  }

  function reset() {
    setEnquiries(initialEnquiries.map((item) => ({ ...item })));
    setFilter("All");
  }

  return (
    <div id="enquiry-demo" ref={panelRef} tabIndex={-1} className={styles.panel} role="region" aria-label="Enquiry Tracker interactive demo" onKeyDown={(event) => { if (event.key === "Escape") onClose?.(); }}>
      <div className={styles.topbar}>
        <span>Enquiry Tracker <span className={styles.sample}>Sample data</span></span>
        {onClose && <button type="button" className={styles.close} onClick={onClose} aria-label="Close Enquiry Tracker demo">Close <span aria-hidden="true">×</span></button>}
      </div>
      <div className={styles.intro}>
        <div><h4>Keep the next step in view.</h4><p>Change a status to see the list and counts respond. Everything resets when you leave.</p></div>
        <button type="button" className={styles.reset} onClick={reset}>Reset demo</button>
      </div>
      <div className={styles.filters} role="group" aria-label="Filter enquiries by status">
        {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item} <span>{counts[item]}</span></button>)}
      </div>
      <p className={styles.announcement} aria-live="polite">Showing {visible.length} {filter === "All" ? "sample enquiries" : `${filter.toLowerCase()} sample enquiries`}.</p>
      <div className={styles.list}>
        {visible.length === 0 ? <p className={styles.empty}>No {filter.toLowerCase()} enquiries. Choose another filter or change a status.</p> : visible.map((item) => (
          <div className={styles.row} key={item.id}>
            <div className={styles.identity}><strong>{item.name}</strong><span>{item.service}</span></div>
            <p className={styles.action}><span>Next action</span>{item.nextAction}</p>
            <div className={styles.statusControl}>
              <label htmlFor={`demo-status-${item.id}`}>Status</label>
              <select id={`demo-status-${item.id}`} value={item.status} onChange={(event) => changeStatus(item.id, event.target.value as Status)}>
                <option>New</option><option>Follow-up</option><option>Completed</option>
              </select>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.note}>This is an interactive concept with fictional sample data. Nothing is saved or sent.</p>
    </div>
  );
}
