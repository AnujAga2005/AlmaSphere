import React, { useState } from 'react';

// Same alumni data
const alumniData = [
  { id: 1, name: 'Priya Sharma', batch: 2018, company: 'Google', industry: 'Tech', location: 'Bangalore', image: 'https://placehold.co/100x100/E0E7FF/4F46E5?text=PS' },
  { id: 2, name: 'Amit Kumar', batch: 2016, company: 'Deloitte', industry: 'Consulting', location: 'Mumbai', image: 'https://placehold.co/100x100/DBEAFE/1D4ED8?text=AK' },
  { id: 3, name: 'Sneha Reddy', batch: 2020, company: 'ISRO', industry: 'Aerospace', location: 'Hyderabad', image: 'https://placehold.co/100x100/FEF2F2/DC2626?text=SR' },
  { id: 4, name: 'Vikram Singh', batch: 2015, company: 'Tata Motors', industry: 'Automotive', location: 'Pune', image: 'https://placehold.co/100x100/FCE7F3/EC4899?text=VS' },
  { id: 5, name: 'Anjali Mehta', batch: 2019, company: 'HDFC Bank', industry: 'Finance', location: 'Delhi', image: 'https://placehold.co/100x100/F5D0FE/A855F7?text=AM' },
  { id: 6, name: 'Rohan Gupta', batch: 2021, company: 'Zomato', industry: 'Tech', location: 'Gurgaon', image: 'https://placehold.co/100x100/D1FAE5/059669?text=RG' },
  { id: 7, name: 'Natasha Desai', batch: 2017, company: 'Sun Pharma', industry: 'Healthcare', location: 'Mumbai', image: 'https://placehold.co/100x100/FEF3C7/D97706?text=ND' },
  { id: 8, name: 'Karan Malhotra', batch: 2018, company: 'Microsoft', industry: 'Tech', location: 'Hyderabad', image: 'https://placehold.co/100x100/CCEEFF/0077CC?text=KM' }
];

export default function Directory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [batchFilter, setBatchFilter] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');

  const filteredAlumni = alumniData.filter(alumnus => {
    return (
      alumnus.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (batchFilter === '' || alumnus.batch.toString() === batchFilter) &&
      (industryFilter === '' || alumnus.industry === industryFilter)
    );
  });

  return (
    <div className="d-flex bg-light min-vh-100">
      {/* Sidebar */}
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

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Header */}
        <header className="d-flex justify-content-between align-items-center p-4 bg-white border-bottom">
          <h2 className="fw-bold">Alumni Directory</h2>
          <img src="https://placehold.co/40x40/E2E8F0/4A5568?text=U" alt="User" className="rounded-circle" />
        </header>

        {/* Content */}
        <main className="flex-grow-1 overflow-auto">
          {/* Filters */}
          <div className="p-4 bg-white border-bottom">
            <div className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-md-4">
                <select className="form-select" value={batchFilter} onChange={e => setBatchFilter(e.target.value)}>
                  <option value="">Filter by Batch</option>
                  <option value="2021">2021</option>
                  <option value="2020">2020</option>
                  <option value="2019">2019</option>
                  <option value="2018">2018</option>
                  <option value="2017">2017</option>
                  <option value="2016">2016</option>
                  <option value="2015">2015</option>
                </select>
              </div>
              <div className="col-md-4">
                <select className="form-select" value={industryFilter} onChange={e => setIndustryFilter(e.target.value)}>
                  <option value="">Filter by Industry</option>
                  <option value="Tech">Tech</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Aerospace">Aerospace</option>
                  <option value="Automotive">Automotive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Alumni Cards */}
          <div className="p-4">
            {filteredAlumni.map(alumnus => (
              <div key={alumnus.id} className="card mb-3 shadow-sm">
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <img src={alumnus.image} alt={alumnus.name} className="rounded-circle border me-3" width="64" height="64" />
                    <div>
                      <h5 className="mb-1 fw-bold">{alumnus.name}</h5>
                      <p className="mb-1 text-muted small">Class of {alumnus.batch} • {alumnus.location}</p>
                      <p className="mb-0 text-primary fw-semibold small">{alumnus.company}</p>
                    </div>
                  </div>
                  <button className="btn btn-outline-primary btn-sm">View Profile</button>
                </div>
              </div>
            ))}
          </div>
          {/* Pagination */}
          <nav className="d-flex justify-content-center pb-4">
            <ul className="pagination">
              <li className="page-item"><a className="page-link" href="#">Previous</a></li>
              <li className="page-item active"><a className="page-link" href="#">1</a></li>
              <li className="page-item"><a className="page-link" href="#">2</a></li>
              <li className="page-item"><a className="page-link" href="#">3</a></li>
              <li className="page-item"><a className="page-link" href="#">Next</a></li>
            </ul>
          </nav>
        </main>
      </div>
    </div>
  );
}
