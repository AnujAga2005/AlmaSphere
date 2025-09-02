import React, { useEffect, useState } from "react";

// It's better to manage data in an array for easier rendering and state management.
const donationsData = [
    {
        id: 1,
        title: "Scholarship Fund for Bright Minds",
        description: "Help us provide scholarships to deserving students from underprivileged backgrounds. Every contribution supports tuition, books, and living expenses.",
        shortDescription: "Support tuition and expenses for deserving students. Your donation empowers future leaders.",
        progress: 75,
        raised: "7,50,000",
        goal: "10,00,000",
        colorClass: "bg-primary"
    },
    {
        id: 2,
        title: "Upgrade Campus Sports Facilities",
        description: "Our sports facilities are in urgent need of an upgrade. This fund will go towards renovating the basketball court, acquiring new gym equipment, and improving the running track.",
        shortDescription: "Help us renovate our basketball court, gym, and running track for student athletes.",
        progress: 40,
        raised: "2,00,000",
        goal: "5,00,000",
        colorClass: "bg-warning"
    },
    {
        id: 3,
        title: "Annual Tech Fest Innovation Grant",
        description: "This grant supports student-led projects for our annual tech fest, 'Innovate 2025'. Funds are used for hardware, software licenses, and materials.",
        shortDescription: "Fund student projects for 'Innovate 2025', fostering creativity and technical skills.",
        progress: 100,
        raised: "1,50,000",
        goal: "1,50,000",
        colorClass: "bg-success"
    }
];


export default function Donations() {
    // State to trigger the animation
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        // This effect handles the modal logic
        const donationModal = document.getElementById("donationModal");
        if (donationModal) {
            const handleModalShow = (event) => {
                const card = event.relatedTarget;
                if (!card) return;

                const title = card.getAttribute("data-title");
                const description = card.getAttribute("data-description");
                const progress = card.getAttribute("data-progress");
                const raised = card.getAttribute("data-raised");
                const goal = card.getAttribute("data-goal");

                document.getElementById("modalTitle").textContent = title;
                document.getElementById("modalDescription").textContent = description;
                document.getElementById("modalProgressText").textContent = `₹${raised} raised of ₹${goal}`;

                const progressBar = document.getElementById("modalProgressBar");
                progressBar.style.width = progress + "%";
                progressBar.textContent = progress + "%";
                
                progressBar.classList.remove("bg-primary", "bg-warning", "bg-success");
                if (progress == 100) {
                    progressBar.classList.add("bg-success");
                } else if (progress < 50) {
                    progressBar.classList.add("bg-warning");
                } else {
                    progressBar.classList.add("bg-primary");
                }
            };
            donationModal.addEventListener("show.bs.modal", handleModalShow);
            return () => {
                donationModal.removeEventListener("show.bs.modal", handleModalShow);
            };
        }
    }, []);

    // This new effect triggers the animation shortly after the component mounts
    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimate(true);
        }, 100); // A small delay to ensure the transition is applied
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <div className="d-flex">
                {/* --- SIDEBAR --- */}
                <aside class="sidebar d-none d-md-block">
      <div class="p-4">
        <h4 class="fw-bold text-primary">AlmaSphere</h4>
      </div>
      <nav class="px-3">
        <a href="/dashboard" class="mb-2">
          <i class="bi bi-house-door me-2"></i> Home
        </a>
        <a href="/directory" class="mb-2">
          <i class="bi bi-search me-2"></i> Directory
        </a>
        <a href="/events" class="mb-2">
          <i class="bi bi-calendar-event me-2"></i> Events
        </a>
        <a href="/mentorship" class="mb-2">
          <i class="bi bi-people me-2"></i> Mentorship
        </a>
        <a href="/donations" class="active mb-2">
          <i class="bi bi-cash me-2"></i> Donations
        </a>
        <a href="/admin-portal">
          <i class="bi bi-person-workspace me-2"></i> Admin Portal
        </a>
      </nav>
    </aside>

                <div className="flex-grow-1">
                    {/* --- HEADER --- */}
                    <header className="d-flex justify-content-between align-items-center p-4 bg-white border-bottom">
                        <h2 className="fw-bold">Support Our Community</h2>
                        <button className="btn btn-success d-flex align-items-center">
                            Start a Fundraiser
                        </button>
                    </header>

                    {/* --- MAIN CONTENT (HORIZONTAL CARDS) --- */}
                    <main className="p-4">
                        <div className="vstack gap-4">
                            {/* Map over the data array to render cards dynamically */}
                            {donationsData.map((donation) => (
                                <div key={donation.id} className="card shadow-sm donation-card"
                                     data-bs-toggle="modal" data-bs-target="#donationModal"
                                     data-title={donation.title}
                                     data-description={donation.description}
                                     data-progress={donation.progress}
                                     data-raised={donation.raised}
                                     data-goal={donation.goal}>
                                    <div className="card-body d-flex flex-column flex-md-row align-items-center p-4">
                                        <div className="flex-grow-1 me-md-4">
                                            <h5 className="card-title fw-bold">{donation.title}</h5>
                                            <p className="card-text text-muted small">{donation.shortDescription}</p>
                                        </div>
                                        <div className="w-100 mt-3 mt-md-0" style={{ minWidth: '250px' }}>
                                            <div className="d-flex justify-content-between">
                                                 <small className="text-muted">₹{donation.raised}</small>
                                                 <small className="text-muted">₹{donation.goal}</small>
                                            </div>
                                            <div className="progress" style={{ height: '10px' }}>
                                                {/* The width is now controlled by the 'animate' state */}
                                                <div 
                                                    className={`progress-bar ${donation.colorClass}`} 
                                                    style={{ 
                                                        width: animate ? `${donation.progress}%` : '0%',
                                                        transition: 'width 1.5s ease-in-out' // CSS transition for the animation
                                                    }}>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>

            {/* --- MODAL --- */}
            <div className="modal fade" id="donationModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 id="modalTitle" className="modal-title fw-bold"></h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <p id="modalDescription" className="text-muted"></p>
                            <div className="mb-3">
                                <div className="progress" style={{ height: '20px' }}>
                                    <div id="modalProgressBar" className="progress-bar" style={{ width: '0%' }}>0%</div>
                                </div>
                                <small id="modalProgressText" className="d-block mt-1 text-end fw-semibold"></small>
                            </div>
                            <h6 className="fw-bold">Top Contributors</h6>
                            <ul className="list-unstyled">
                                <li className="d-flex align-items-center mb-2">
                                    <img src="https://placehold.co/50x50/FEF2F2/DC2626?text=RV" className="rounded-circle me-3" alt="Contributor"/>
                                    <div>
                                        <p className="mb-0 fw-semibold">Rahul Verma</p>
                                        <small className="text-success">Donated ₹25,000</small>
                                    </div>
                                </li>
                                <li className="d-flex align-items-center">
                                    <img src="https://placehold.co/50x50/FCE7F3/EC4899?text=NM" className="rounded-circle me-3" alt="Contributor"/>
                                    <div>
                                        <p className="mb-0 fw-semibold">Neha Menon</p>
                                        <small className="text-success">Donated ₹15,000</small>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-primary">Donate Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

