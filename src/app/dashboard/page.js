import { Calendar, TrendingUp, Users, Clock, DollarSign } from 'lucide-react';

const appointments = [
  { id: 1, time: "10:00 AM", client: "James Bond", service: "The Royal Shave", status: "Upcoming" },
  { id: 2, time: "11:00 AM", client: "Bruce Wayne", service: "Executive Cut", status: "Upcoming" },
  { id: 3, time: "01:30 PM", client: "Tony Stark", service: "Beard Sculpture", status: "Confirmed" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-serif">Barber Terminal</h1>
            <p className="text-muted-foreground uppercase tracking-widest text-xs mt-2">Station 04 • Vincent Rossi</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-serif text-primary">$1,240.00</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Daily Earnings</div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: "Appointments", value: "8", icon: Calendar },
            { label: "Retention", value: "94%", icon: Users },
            { label: "Avg. Ticket", value: "$85", icon: DollarSign },
            { label: "Hours", value: "6.5", icon: Clock },
          ].map((stat, i) => (
            <div key={i} className="p-6 glass rounded-2xl border border-white/5 space-y-4">
              <div className="flex justify-between items-start">
                <stat.icon size={20} className="text-primary/60" />
                <TrendingUp size={14} className="text-green-500" />
              </div>
              <div>
                <div className="text-2xl font-medium">{stat.value}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Appointment List */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-serif">Today's Agenda</h2>
            <div className="space-y-4">
              {appointments.map((appt) => (
                <div key={appt.id} className="p-6 glass rounded-xl border border-white/5 flex items-center justify-between group hover:border-primary/20 transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="text-xl font-serif text-primary w-24">{appt.time}</div>
                    <div>
                      <div className="text-lg font-medium">{appt.client}</div>
                      <div className="text-sm text-muted-foreground">{appt.service}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {appt.status}
                    </span>
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                      <Clock size={18} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Notes / Quick Actions */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif">Station Notes</h2>
            <div className="p-6 glass rounded-xl border border-white/5 h-64 italic text-muted-foreground text-sm">
              "James prefers the eucalyptus oil for the hot towel. Bruce mentioned he's traveling next week, suggest the travel kit."
            </div>
            <button className="w-full py-4 glass luxury-border rounded-xl text-xs uppercase tracking-widest hover:bg-primary/5 transition-colors">
              Update Availability
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
