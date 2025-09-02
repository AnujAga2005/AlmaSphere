import React from 'react'
import avatar1 from '../media/images/avatar1.svg';

export default function Testimonials() {
  return (
    <>
    <section className="container my-5">
      <h2 className="text-center fw-bold mb-5">What Our Alumni Say</h2>

      <div className="row g-4 mb-5">

        {/* Testimonial 1 */}
        <div className="col-12">
          <div className="card shadow-lg border-0 p-3 py-4" style={{ borderRadius: '30px' }}>
            <div className="row g-3 align-items-center">
              <div className="col-md-2 text-center">
                <img 
                  src={avatar1}
                  alt="Alumni 1" 
                  className="rounded-circle img-fluid w-25"
                  
                />
              </div>
              <div className="col-md-10">
                <h5 className="fw-bold mb-1">John Doe <small className="text-muted">| Class of 2015</small></h5>
                <p className="text-secondary mb-0">
                  AlmaSphere helped me reconnect with my batchmates and explore amazing mentorship opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="col-12 mt-5">
          <div className="card shadow-lg border-0 p-3 py-4" style={{ borderRadius: '30px' }}>
            <div className="row g-3 align-items-center">
              <div className="col-md-2 text-center">
                <img 
                  src={avatar1} 
                  alt="Alumni 2" 
                  className="rounded-circle img-fluid w-25"
                />
              </div>
              <div className="col-md-10">
                <h5 className="fw-bold mb-1">Jane Smith <small className="text-muted">| Class of 2018</small></h5>
                <p className="text-secondary mb-0">
                  The mentorship hub allowed me to give back and guide juniors in their careers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className="col-12 mb-5 mt-5">
          <div className="card shadow-lg border-0 p-3 py-4" style={{ borderRadius: '30px' }}>
            <div className="row g-3 align-items-center">
              <div className="col-md-2 text-center">
                <img
                  src={avatar1}
                  alt="Alumni 3"
                  className="rounded-circle img-fluid w-25"
                />
              </div>
              <div className="col-md-10">
                <h5 className="fw-bold mb-1">Rahul Mehta <small className="text-muted">| Class of 2020</small></h5>
                <p className="text-secondary mb-0">
                  From networking to events, AlmaSphere keeps me connected to my alma mater.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
      
    </section>
    <div className='my-5'> <br /> </div>
    </>
  )
}
