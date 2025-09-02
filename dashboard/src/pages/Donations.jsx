import React, { useEffect } from "react";

export default function Donations() {
    useEffect(() => {
        // This effect is set up to work with Bootstrap's modal events.
        // It listens for when a modal is about to be shown.
        const donationModal = document.getElementById("donationModal");

        if (donationModal) {
            const handleModalShow = (event) => {
                // event.relatedTarget is the button/card that triggered the modal
                const card = event.relatedTarget;
                if (!card) return;

                // Get all the data from the card's data-* attributes
                const title = card.getAttribute("data-title");
                const description = card.getAttribute("data-description");
                const progress = card.getAttribute("data-progress");
                const raised = card.getAttribute("data-raised");
                const goal = card.getAttribute("data-goal");

                // Populate the modal with the data
                document.getElementById("modalTitle").textContent = title;
                document.getElementById("modalDescription").textContent = description;
                document.getElementById(
                    "modalProgressText"
                ).textContent = `₹${raised} raised of ₹${goal}`;

                const progressBar = document.getElementById("modalProgressBar");
                progressBar.style.width = progress + "%";
                progressBar.textContent = progress + "%";
                
                // Update progress bar color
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

            // Cleanup function to prevent memory leaks
            return () => {
                donationModal.removeEventListener("show.bs.modal", handleModalShow);
            };
        }
    }, []); // Empty dependency array means this effect runs only once

    return (
        <>
            <div className="d-flex">
                {/* --- SIDEBAR --- */}
                {/* Corrected 'style' attribute to be an object */}
                <aside class="sidebar d-none d-md-block">
      <div class="p-4">
        <h4 class="fw-bold text-primary">AlmaSphere</h4>
      </div>
      <nav class="px-3">
        <a href="/dashboard" class="active mb-2">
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
        <a href="/donations" class="mb-2">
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

                    {/* --- MAIN CONTENT --- */}
                    <main className="p-4">
                        <div className="row g-4">
                            {/* Card 1 */}
                            <div className="col-md-6">
                                <div className="card shadow-sm h-100 donation-card"
                                    data-bs-toggle="modal" data-bs-target="#donationModal"
                                    data-title="Scholarship Fund for Bright Minds"
                                    data-description="Help us provide scholarships to deserving students from underprivileged backgrounds. Every contribution supports tuition, books, and living expenses."
                                    data-progress="75"
                                    data-raised="7,50,000"
                                    data-goal="10,00,000">
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Scholarship Fund for Bright Minds</h5>
                                        <p className="card-text text-muted">Support tuition and expenses for deserving students. Your donation empowers future leaders.</p>
                                        <div className="progress" style={{ height: '20px' }}>
                                            {/* Corrected 'style' attribute */}
                                            <div className="progress-bar bg-primary" style={{ width: '75%' }}>75%</div>
                                        </div>
                                        <small className="text-muted d-block text-end mt-1">₹7,50,000 / ₹10,00,000</small>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="col-md-6">
                                <div className="card shadow-sm h-100 donation-card"
                                    data-bs-toggle="modal" data-bs-target="#donationModal"
                                    data-title="Upgrade Campus Sports Facilities"
                                    data-description="Our sports facilities are in urgent need of an upgrade. This fund will go towards renovating the basketball court, acquiring new gym equipment, and improving the running track."
                                    data-progress="40"
                                    data-raised="2,00,000"
                                    data-goal="5,00,000">
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Upgrade Campus Sports Facilities</h5>
                                        <p className="card-text text-muted">Help us renovate our basketball court, gym, and running track for student athletes.</p>
                                        <div className="progress" style={{ height: '20px' }}>
                                            {/* Corrected 'style' attribute */}
                                            <div className="progress-bar bg-warning" style={{ width: '40%' }}>40%</div>
                                        </div>
                                        <small className="text-muted d-block text-end mt-1">₹2,00,000 / ₹5,00,000</small>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Card 3 */}
                            <div className="col-md-6">
                                <div className="card shadow-sm h-100 donation-card"
                                     data-bs-toggle="modal" data-bs-target="#donationModal"
                                     data-title="Annual Tech Fest Innovation Grant"
                                     data-description="This grant supports student-led projects for our annual tech fest, 'Innovate 2025'. Funds are used for hardware, software licenses, and materials."
                                     data-progress="100"
                                     data-raised="1,50,000"
                                     data-goal="1,50,000">
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Annual Tech Fest Innovation Grant</h5>
                                        <p className="card-text text-muted">Fund student projects for 'Innovate 2025', fostering creativity and technical skills.</p>
                                        <div className="progress" style={{ height: '20px' }}>
                                             {/* Corrected 'style' attribute */}
                                            <div className="progress-bar bg-success" style={{ width: '100%' }}>100%</div>
                                        </div>
                                        <small className="text-muted d-block text-end mt-1">₹1,50,000 / ₹1,50,000</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>

            {/* --- MODAL --- */}
            {/* Corrected 'tabindex' to 'tabIndex' */}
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
                                    {/* Corrected 'style' attribute */}
                                    <div id="modalProgressBar" className="progress-bar" style={{ width: '0%' }}>0%</div>
                                </div>
                                <small id="modalProgressText" className="d-block mt-1 text-end fw-semibold"></small>
                            </div>

                            <h6 className="fw-bold">Top Contributors</h6>
                            <ul className="list-unstyled">
                                <li className="d-flex align-items-center mb-2">
                                    {/* Corrected 'class' to 'className' */}
                                    <img src="https://placehold.co/50x50/FEF2F2/DC2626?text=RV" className="rounded-circle me-3" alt="Contributor"/>
                                    <div>
                                        <p className="mb-0 fw-semibold">Rahul Verma</p>
                                        <small className="text-success">Donated ₹25,000</small>
                                    </div>
                                </li>
                                <li className="d-flex align-items-center">
                                    {/* Corrected 'class' to 'className' */}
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
