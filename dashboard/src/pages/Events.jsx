import React, { useState } from "react";
const eventsData = [
    {
        id: 1,
        title: "Annual Alumni Meetup 2025",
        image: "https://placehold.co/600x400/3B82F6/FFFFFF?text=Meetup",
        date: "Saturday, October 18, 2025 @ 6:00 PM",
        location: "Main Auditorium, University Campus",
        shortDescription: "A great opportunity to network, reconnect with faculty, and relive old memories.",
        longDescription: "Join us for the most awaited event of the year! A great opportunity to network with fellow alumni, reconnect with faculty, and relive old memories. Dinner and entertainment will be provided."
    },
    {
        id: 2,
        title: "Webinar: AI in FinTech",
        image: "https://placehold.co/600x400/F97316/FFFFFF?text=Webinar",
        date: "Tuesday, November 05, 2025 @ 7:00 PM",
        location: "Virtual Event (Zoom)",
        shortDescription: "Explore the latest trends, challenges, and career opportunities in AI-driven finance.",
        longDescription: "Explore the transformative impact of Artificial Intelligence in the Financial Technology sector. Hosted by alumnus Siddharth Patel (Founder, EcoSolutions), this webinar will cover the latest trends, challenges, and career opportunities in AI-driven finance."
    },
    {
        id: 3,
        title: "Startup Pitch Night",
        image: "https://placehold.co/600x400/10B981/FFFFFF?text=Pitch+Night",
        date: "Friday, December 12, 2025 @ 5:00 PM",
        location: "Innovation Hub, Tech Park",
        shortDescription: "Pitch your startup idea to a panel of alumni investors and get valuable feedback.",
        longDescription: "Have a startup idea? Pitch it to a panel of alumni investors and entrepreneurs. This is your chance to get valuable feedback, find co-founders, and potentially secure seed funding. All students and alumni are welcome to attend and watch."
    }
];

export default function Events() {
    const [selectedEvent, setSelectedEvent] = useState(null);

    const handleCardClick = (event) => {
        setSelectedEvent(event);
    };

    const closeModal = () => {
        setSelectedEvent(null);
    };


    
  return (
    <>
            <div className="d-flex bg-light min-vh-100">
                {/* --- SIDEBAR --- */}
                <aside className="sidebar d-none d-md-block">
                    <div className="p-4">
                        <h4 className="fw-bold text-primary">AlmaSphere</h4>
                    </div>
                    <nav className="px-3">
                        <a href="/" className=" mb-2">
                            <i className="bi bi-house-door me-2"></i> Home
                        </a>
                        <a href="#" className="mb-2">
                            <i className="bi bi-search me-2"></i> Directory
                        </a>
                        <a href="/events" className="active mb-2">
                            <i className="bi bi-calendar-event me-2"></i> Events
                        </a>
                        <a href="/mentorship" className="mb-2">
                            <i className="bi bi-people me-2"></i> Mentorship
                        </a>
                        <a href="/donations">
                            <i className="bi bi-cash me-2"></i> Donations
                        </a>
                    </nav>
                </aside>

                <div className="flex-grow-1">
                    {/* --- HEADER --- */}
                    <header className="d-flex justify-content-between align-items-center p-4 bg-white border-bottom border-light-subtle">
                        <h2 className="fs-4 fw-bold text-dark">Upcoming Events</h2>
                        <button className="btn btn-primary fw-semibold px-4 py-2 rounded-lg">
                            Create Event
                        </button>
                    </header>

                    {/* --- MAIN CONTENT --- */}
                    <main className="p-4">
                        <div className="input-group mb-4">
                            <input type="text" className="form-control shadow border-1 p-2" placeholder="Search events..." />
                            <button className="btn btn-primary p-2" type="button">Search</button>
                        </div>
                        <div className="row g-4 mt-3">
                            {eventsData.map((event) => (
                                <div key={event.id} className="col-12 col-md-6 col-lg-4">
                                    <div className="card h-100 shadow-sm overflow-hidden border-0 cursor-pointer hover-shadow-lg"
                                        onClick={() => handleCardClick(event)} data-bs-toggle="modal" data-bs-target="#eventDetailModal">
                                        <img src={event.image} className="card-img-top w-100" style={{ height: '192px', objectFit: 'cover' }} alt={event.title} />
                                        <div className="card-body d-flex flex-column justify-content-between">
                                            <div>
                                                <h5 className="card-title fw-bold text-dark">{event.title}</h5>
                                                <p className="card-subtitle text-muted mt-1 mb-2">{event.date.split('@')[0].trim()}</p>
                                                <p className="card-text text-secondary">{event.shortDescription}</p>
                                            </div>
                                            <div className="mt-auto">
                                                <span className="text-primary fw-semibold w-100">View Details</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>

            {/* --- EVENT DETAIL MODAL (BOOTSTRAP) --- */}
            <div className="modal fade" id="eventDetailModal" tabIndex="-1" aria-labelledby="eventDetailModalLabel" aria-hidden="true" onClick={closeModal}>
                <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-content shadow-lg border-0">
                        {selectedEvent && (
                            <>
                                <div className="modal-header border-0 pb-0 d-flex justify-content-between align-items-start">
                                    <h5 className="modal-title fs-4 fw-bold text-dark" id="eventDetailModalLabel">{selectedEvent.title}</h5>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={closeModal}></button>
                                </div>
                                <div className="modal-body pt-0">
                                    <img src={selectedEvent.image} className="w-100 rounded-3 mb-3" style={{ height: '256px', objectFit: 'cover' }} alt={selectedEvent.title} />
                                    <div className="row g-3 mb-3">
                                        <div className="col-sm-6">
                                            <p className="fw-bold text-dark mb-1">Date & Time</p>
                                            <p className="text-secondary mb-0">{selectedEvent.date}</p>
                                        </div>
                                        <div className="col-sm-6">
                                            <p className="fw-bold text-dark mb-1">Location</p>
                                            <p className="text-secondary mb-0">{selectedEvent.location}</p>
                                        </div>
                                    </div>
                                    <p className="text-secondary">{selectedEvent.longDescription}</p>
                                </div>
                                <div className="modal-footer bg-light border-0 pt-0">
                                    <button className="btn btn-primary fw-bold w-100 py-3 rounded-3" data-bs-dismiss="modal" onClick={closeModal}>
                                        RSVP for this Event
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
  )
}
