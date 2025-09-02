import React from 'react'
import './DashBoard.css'
export default function DashBoardComp() {
  return (
    <>
    <div class="d-flex">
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
    

    <div class="flex-grow-1 d-flex flex-column">

      <header class="d-flex justify-content-between align-items-center p-3 bg-white border-bottom">
        <h5 class="fw-bold mb-0">Welcome, Anuj!</h5>
        <div class="d-flex align-items-center gap-3">
          <button class="btn btn-light">
            <i class="bi bi-bell"></i>
          </button>
          <div class="dropdown">
            <button class="btn d-flex align-items-center" data-bs-toggle="dropdown">
              <img src="https://placehold.co/80x80/E0E7FF/3B82F6?text=AD" class="rounded-circle me-2" width="40" height="40"/>
              <span class="d-none d-md-inline fw-semibold">Anuj Agarwal</span>
            </button>
          </div>
        </div>
      </header>
      
      <main class="flex-grow-1 overflow-auto p-4">
        <div class="row g-4">
          
          <div class="col-lg-8">
            
            <div class="card mb-4">
              <div class="card-body">
                <div class="d-flex mb-3">
                  <img src="https://placehold.co/80x80/E0E7FF/3B82F6?text=AA" class="rounded-circle me-3" width="50" height="50"/>
                  <textarea class="form-control" rows="3" placeholder="Share an update, Anuj..."></textarea>
                </div>
                <div class="text-end">
                  <button class="btn btn-primary">Post</button>
                </div>
              </div>
            </div>
            
            <div class="card mb-4">
              <div class="card-body">
                <div class="d-flex align-items-center mb-3">
                  <img src="https://placehold.co/80x80/FEF2F2/DC2626?text=RV" class="rounded-circle me-3" width="50" height="50"/>
                  <div>
                    <h6 class="mb-0 fw-bold">Rahul Verma <span class="text-muted small">Class of 2012</span></h6>
                    <small class="text-muted">2 hours ago</small>
                  </div>
                </div>
                <p>Excited to share that our startup, InnovateAI, just secured Series A funding! It's been a long journey... #startup #hiring</p>
                <div class="d-flex gap-3 text-muted">
                  <button class="btn btn-sm btn-light"><i class="bi bi-heart me-1"></i> Like</button>
                  <button class="btn btn-sm btn-light"><i class="bi bi-chat me-1"></i> Comment</button>
                  <button class="btn btn-sm btn-light"><i class="bi bi-share me-1"></i> Share</button>
                </div>
              </div>
            </div>
            

            <div class="card">
              <div class="card-body">
                <div class="d-flex align-items-center mb-3">
                  <img src="https://placehold.co/80x80/E0F2F7/0891B2?text=AC" class="rounded-circle me-3" width="50" height="50"/>
                  <div>
                    <h6 class="mb-0 fw-bold">Alumni Committee <span class="badge bg-primary">Official</span></h6>
                    <small class="text-muted">1 day ago</small>
                  </div>
                </div>
                <p>Join us for the Annual Alumni Meetup 2025! A great opportunity to network and reconnect. RSVP below!</p>
                <div class="d-flex justify-content-between align-items-center border p-3 rounded">
                  <div>
                    <h6 class="fw-bold mb-1">Annual Alumni Meetup 2025</h6>
                    <small class="text-muted">Saturday, October 18, 2025 @ 6:00 PM</small>
                  </div>
                  <button class="btn btn-success">RSVP</button>
                </div>
              </div>
            </div>
            
          </div>
          

          <div class="col-lg-4">
            
            <div class="card mb-4">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Upcoming Events</h5>
                <ul class="list-unstyled">
                  <li class="d-flex align-items-center mb-3">
                    <div class="text-center bg-primary-subtle px-3 py-2 rounded me-3">
                      <div class="fw-bold text-primary small">OCT</div>
                      <div class="fw-bold text-primary fs-5">18</div>
                    </div>
                    <div>
                      <div class="fw-semibold">Annual Alumni Meetup</div>
                      <small class="text-muted">6:00 PM - Main Auditorium</small>
                    </div>
                  </li>
                  <li class="d-flex align-items-center">
                    <div class="text-center bg-success-subtle px-3 py-2 rounded me-3">
                      <div class="fw-bold text-success small">NOV</div>
                      <div class="fw-bold text-success fs-5">05</div>
                    </div>
                    <div>
                      <div class="fw-semibold">Webinar: AI in FinTech</div>
                      <small class="text-muted">7:00 PM - Virtual</small>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            
            <div class="card">
              <div class="card-body">
                <h5 class="fw-bold mb-3">Featured Alumni</h5>
                <ul class="list-unstyled">
                  <li class="d-flex align-items-center mb-3">
                    <img src="https://placehold.co/80x80/FFF7ED/F97316?text=SP" class="rounded-circle me-3" width="50" height="50"/>
                    <div>
                      <div class="fw-bold">Siddharth Patel</div>
                      <small class="text-muted">Founder, EcoSolutions</small>
                    </div>
                  </li>
                  <li class="d-flex align-items-center">
                    <img src="https://placehold.co/80x80/FCE7F3/EC4899?text=NM" class="rounded-circle me-3" width="50" height="50"/>
                    <div>
                      <div class="fw-bold">Neha Menon</div>
                      <small class="text-muted">Lead Scientist, AstroGen</small>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            
          </div>
          
        </div>
      </main>
      
    </div>
  </div>
    </>
  )
}
