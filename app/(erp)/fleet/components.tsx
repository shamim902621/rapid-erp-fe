"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";

export function FleetHeader({
  title,
  action,
  addHref,
  addLabel,
}: {
  title: string;
  action?: React.ReactNode;
  addHref?: string;
  addLabel?: string;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#91a5aa]">Fleet</p>
        <h1 className="mt-1 text-[23px] font-semibold tracking-[-0.02em]">{title}</h1>
      </div>
      {action ?? (addHref && (
        <Link href={addHref} className="inline-flex h-[34px] items-center gap-2 rounded-[5px] bg-[#4bad4b] px-3.5 text-[11px] font-semibold text-white">
          <Plus size={14} />{addLabel ?? "New"}
        </Link>
      ))}
    </header>
  );
}

function Table({
  columns,
  empty = "Nothing to show.",
}: {
  columns: string[];
  empty?: string;
}) {
  return (
    <section className="mt-4 overflow-hidden rounded-[7px] border border-[#15383d] bg-[#08252a]">
      <div
        className="grid border-b border-[#15383d] px-4 py-3 text-[9px] uppercase tracking-[0.06em] text-[#91a5aa]"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(100px, 1fr))` }}
      >
        {columns.map((column) => <span key={column}>{column}</span>)}
      </div>
      <p className="py-12 text-center text-[10px] text-[#789096]">{empty}</p>
    </section>
  );
}

export function FleetDashboardPage() {
  const metrics = [
    ["Vehicles", "0"], ["Available", "0"], ["In maintenance", "0"],
    ["Active drivers", "0"], ["Without a vehicle", "0"], ["Waiting for approval", "0"],
    ["Waiting to allocate", "0"], ["Trips today", "0"], ["On the road", "0"],
    ["Daily riders", "0"], ["Active routes", "0"], ["Trip cost this month", "AED 0.00"],
  ];
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Dashboard" />
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {metrics.map(([label, value]) => (
          <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-3">
            <p className="text-[9px] text-[#789096]">{label}</p><p className="mt-1 text-[18px] font-semibold">{value}</p>
          </section>
        ))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Renewals in 30 days</header>
          <p className="py-10 text-center text-[9px] text-[#789096]">Nothing to renew in the next 30 days.</p>
        </section>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Next trips</header>
          <div className="grid grid-cols-4 border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Number</span><span>Leaves</span><span>Vehicle</span><span>Status</span></div>
          <p className="py-10 text-center text-[9px] text-[#789096]">No trips coming up.</p>
        </section>
      </div>
    </div>
  );
}

export function FleetApprovalsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Waiting for me" />
      <Table columns={["Number", "Employee", "Approvals"]} empty="Nothing is waiting for you." />
    </div>
  );
}

export function FleetSchedulePage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Schedule" />
      <div className="mt-5 flex items-center border-b border-[#15383d] pb-3">
        <button type="button" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px]">Week of 13 Dec 2026</button>
        <div className="ml-auto flex gap-2"><button type="button" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px]">Earlier</button><button type="button" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px]">Today</button><button type="button" className="h-[28px] rounded-[4px] border border-[#1d3d43] px-2 text-[9px]">Later</button></div>
      </div>
      <p className="py-20 text-center text-[10px] text-[#789096]">Nothing scheduled this week.</p>
    </div>
  );
}

export function TripRequestsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Trip requests" addHref="/fleet/trip-requests/new" addLabel="New request" />
      <Table columns={["Number", "Employee", "From", "To", "Vehicle", "Status"]} empty="No trip requests." />
    </div>
  );
}

export function NewTripRequestPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Trip requests" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New trip request</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Trip type<select className={field}><option>Round trip</option><option>One way</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Employee<select className={field}><option>EMP-00001 · akash kumar</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Passengers<input type="number" defaultValue="1" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Leave<input type="datetime-local" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">From<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Back by<input type="datetime-local" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">To<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Approval flow<select className={field}><option>None</option></select></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Purpose<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />Send for approval</label>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
    </div>
  );
}

export function FleetRosterPage() {
  const [tab, setTab] = useState("Inbox");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Daily roster" addHref="/fleet/roster/new" addLabel="New subscription" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Daily roster</header>
        <div className="flex gap-1 px-4 pt-3">
          {["Inbox", "Active", "Ended"].map((item) => (
            <button key={item} type="button" onClick={() => setTab(item)} className={`h-[28px] rounded-t-[4px] px-3 text-[9px] ${tab === item ? "bg-white text-[#08252a]" : "text-[#91a5aa]"}`}>{item}</button>
          ))}
        </div>
        <p className="px-4 py-2 text-[9px] text-[#789096]">Approved: choose a route and a stop for each.</p>
        <Table columns={["Number", "Employee", "From", "Until", "Status"]} empty="Nothing here." />
      </section>
    </div>
  );
}

export function FleetRoutesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Routes" />
      <Table columns={["Number", "Name", "Shift", "Location", "Active"]} empty="No routes yet." />
    </div>
  );
}

export function FleetRouteDetailPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Routes" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">RT-000001 · akash testing</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Name<input className={field} defaultValue="akash testing" /></label>
          <label className="text-[9px] text-[#91a5aa]">Name in Arabic<input dir="rtl" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Leaves at<input type="time" defaultValue="07:00" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Minutes<input type="number" defaultValue="60" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Shift<select className={field}><option>Morning</option><option>Evening</option><option>Night</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Location<select className={field}><option>Main Store</option></select></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Days<div className="mt-2 flex flex-wrap gap-3">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((day) => <label key={day} className="flex items-center gap-1"><input type="checkbox" defaultChecked={day !== "Fri" && day !== "Sat"} />{day}</label>)}</div></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Notes<textarea rows={3} defaultValue="trip" className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />Active</label>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a]">
        <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">Stops</header>
        <div className="grid grid-cols-[1.4fr_1fr_1fr] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Stop</span><span>Name in Arabic</span><span>Minutes from start</span></div>
        <p className="py-10 text-center text-[9px] text-[#789096]">Nothing here.</p>
      </section>
    </div>
  );
}

export function FleetVehiclesPage() {
  const [tab, setTab] = useState("Available");
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Vehicles" addHref="/fleet/vehicles/new" addLabel="New vehicle" />
      <div className="mt-5 flex gap-1 border-b border-[#15383d]">
        {["Available", "In maintenance", "Decommissioned"].map((item) => (
          <button key={item} type="button" onClick={() => setTab(item)} className={`h-[34px] px-3 text-[9px] ${tab === item ? "border-b-2 border-[#61b36a] text-white" : "text-[#91a5aa]"}`}>{item}</button>
        ))}
      </div>
      <Table columns={["Number", "Plate", "Type", "Seats", "Ownership", "Driver", "Registration expires", "Insurance expires", "Status"]} empty="No vehicles yet." />
    </div>
  );
}

export function NewVehiclePage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Vehicles" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New vehicle</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Plate<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Type<select className={field}><option>Car</option><option>Van</option><option>Bus</option><option>Truck</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Seats<input type="number" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Ownership<select className={field}><option>Owned</option><option>Leased</option><option>Rented</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Vendor<select className={field}><option>No vendor</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Contract<select className={field}><option>No contract</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Status<select className={field}><option>Available</option><option>In maintenance</option><option>Decommissioned</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Why<select className={field}><option>Choose</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Registration expires<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Insurance expires<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Cost per day<input type="number" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Location<select className={field}><option>No location</option><option>Main Store</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Make<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Model<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Year<input type="number" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Colour<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">VIN<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Notes<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
    </div>
  );
}

export function FleetDriversPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Drivers" addHref="/fleet/drivers/new" addLabel="New driver" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08250a]">
        <div className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr_1fr_1.2fr_0.8fr] border-b border-[#15383d] px-4 py-3 text-[9px] uppercase text-[#91a5aa]">
          <span>Number</span><span>Name</span><span>Employment</span><span>Phone</span><span>Licence expires</span><span>Vehicle now</span><span>Status</span>
        </div>
        <p className="py-12 text-center text-[10px] text-[#789096]">No drivers yet.</p>
      </section>
    </div>
  );
}

export function NewDriverPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Drivers" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New driver</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Name<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Name in Arabic<input dir="rtl" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Phone<input type="tel" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Employment<select className={field}><option>Our employee</option><option>Vendor</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Employee record<select className={field}><option>EMP-00001 · akash kumar</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Vendor<select className={field}><option>No vendor</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Licence number<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Licence expires<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Licence classes<div className="mt-2 flex gap-4">{["Light vehicle","Heavy vehicle","Bus","Motorbike","Forklift"].map((item) => <label key={item} className="flex items-center gap-1"><input type="checkbox" />{item}</label>)}</div></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Notes<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />Active</label>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
    </div>
  );
}

export function FleetVendorsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Vendors" addHref="/fleet/vendors/new" addLabel="New vendor" />
      <Table columns={["Number", "Name", "Type", "Contact person", "Contracts", "Vehicles", "Status"]} empty="No vendors yet." />
    </div>
  );
}

export function NewVendorPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Vendors" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New vendor</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa]">Name<input required className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Name in Arabic<input dir="rtl" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Type<select className={field}><option>Car rental</option><option>Leasing</option><option>Maintenance and repair</option><option>Fuel</option><option>Transport services</option><option>Other</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Contact person<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Phone<input type="tel" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Email<input type="email" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Tax number<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Address<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Notes<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />Active</label>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
      <p className="mt-4 text-[9px] text-[#789096]">Save the record first, then add documents.</p>
    </div>
  );
}

export function FleetContractsPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Contracts" addHref="/fleet/contracts/new" addLabel="New contract" />
      <Table columns={["Number", "Title", "Vendor", "Type", "Starts", "Ends", "Amount", "Status"]} empty="No contracts yet." />
    </div>
  );
}

export function NewContractPage() {
  const field = "mt-1 h-[36px] w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 text-[10px] text-white";
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader title="Contracts" />
      <section className="mt-5 rounded-[7px] border border-[#15383d] bg-[#08252a] p-4">
        <p className="mb-4 text-[10px] font-semibold">New contract</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Title<input className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Vendor<select className={field}><option>None</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Type<select className={field}><option>Rental</option><option>Leasing</option><option>Maintenance</option><option>Fuel</option><option>Transport</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Starts<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Ends<input type="date" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa]">Billing<select className={field}><option>Monthly</option><option>Weekly</option><option>Daily</option><option>Per trip</option></select></label>
          <label className="text-[9px] text-[#91a5aa]">Amount<input type="number" className={field} /></label>
          <label className="text-[9px] text-[#91a5aa] sm:col-span-2">Notes<textarea rows={3} className="mt-1 w-full rounded-[5px] border border-[#1d3d43] bg-[#061d21] px-3 py-2 text-[10px] text-white" /></label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-[9px]"><input type="checkbox" defaultChecked />Active</label>
        <button type="button" className="mt-4 h-[34px] rounded-[5px] bg-[#4bad4b] px-4 text-[10px] font-semibold">Save</button>
      </section>
      <p className="mt-4 text-[9px] text-[#789096]">Save the record first, then add documents.</p>
    </div>
  );
}

export function FleetExpensesPage() {
  return (
    <div className="px-[30px] pb-12 pt-[30px]">
      <FleetHeader
        title="Expenses"
        action={
          <div className="flex gap-2">
            <button type="button" className="h-[34px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px] text-[#c1d0d2]">Earlier</button>
            <button type="button" className="h-[34px] rounded-[5px] border border-[#1d3d43] px-3 text-[9px] text-[#c1d0d2]">Later</button>
          </div>
        }
      />
      <p className="mt-5 text-[10px] text-[#91a5aa]">Expenses · December 2026</p>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {[["Trip cost", "AED 0.00"], ["Contract cost this month", "AED 0.00"], ["Total", "AED 0.00"]].map(([label, value]) => (
          <section key={label} className="rounded-[7px] border border-[#15383d] bg-[#08252a] p-4"><p className="text-[9px] text-[#789096]">{label}</p><p className="mt-1 text-[14px] font-semibold">{value}</p></section>
        ))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">By vehicle</header>
          <div className="grid grid-cols-3 px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Vehicle</span><span>Trip cost</span><span>Contracts</span></div>
          <p className="py-10 text-center text-[9px] text-[#789096]">No costs this month.</p>
        </section>
        <section className="rounded-[7px] border border-[#15383d] bg-[#08252a]">
          <header className="border-b border-[#15383d] px-4 py-3 text-[10px] font-semibold">By vendor</header>
          <div className="grid grid-cols-3 px-4 py-3 text-[9px] uppercase text-[#91a5aa]"><span>Vendor</span><span>Contracts</span><span>Contract cost</span></div>
          <p className="py-10 text-center text-[9px] text-[#789096]">No costs this month.</p>
        </section>
      </div>
    </div>
  );
}
