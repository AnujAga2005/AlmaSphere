import React from 'react'
import Typewriter from 'typewriter-effect';
import './HeroSection.css';
import './CardAnimations.css';
import './Modal.css'
export default function HeroSection() {
  return (
    <>
    <div className='hero-section container-fluid' style={{ backgroundImage: 'linear-gradient(135deg, #4f8ef7, #75a1f3)' , borderBottomLeftRadius: '30px', borderBottomRightRadius: '30px' }}>

       <div className="d-flex justify-content-between align-items-center px-5 py-3" >
        <p className='fs-4 pb-3 py-3' style={{ color: '#fff', fontFamily: 'Arial, sans-serif', margin: 0 }}>
          AlmaSphere
        </p>

        <div>
          <button type="button pb-3" className="btn text-white  me-4 border-0  fw-bold my-custom-button" data-bs-toggle="modal" data-bs-target="#LoginModal" data-bs-whatever="@mdo">Login</button>
          <button type="button pb-3" className="btn btn-light fw-bold my-custom-button" data-bs-toggle="modal" data-bs-target="#SignUpModal" data-bs-whatever="@mdo">Sign Up</button>
        </div>
        
        {/* Login Modal */}
        <div className="modal fade" id="LoginModal" tabindex="-1" aria-labelledby="LoginModalLabel" aria-hidden="true" >
          <div className="modal-dialog " >
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="LoginModalLabel">Login</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label for="recipient-name" className="col-form-label">Email:</label>
                  <input type="text" className="form-control" id="recipient-name" />
                </div>
                <div className="mb-3">
                  <label for="message-text" className="col-form-label">Password:</label>
                  <input type="password" className="form-control" id="message-text" />
                </div>
              </form>
            </div>
          <div class="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <a href="/dashboard" type="button" className="btn btn-primary">Login</a>
          </div>
        </div>
      </div>
    </div>

    {/* Signup Modal */}
        <div className="modal fade" id="SignUpModal" tabindex="-1" aria-labelledby="SignUpModalLabel" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="SignUpModalLabel">Sign Up</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label for="recipient-name" className="col-form-label">Name:</label>
                  <input type="text" className="form-control" id="recipient-name" />
                </div>
                <div className="mb-3">
                  <label for="recipient-name" className="col-form-label">Email:</label>
                  <input type="text" className="form-control" id="recipient-email" />
                </div>
                <div className="mb-3">
                  <label for="message-text" className="col-form-label">Create Password:</label>
                  <input type="password" className="form-control" id="message-text" />
                </div>
              </form>
            </div>
          <div class="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <a href="/dashboard" type="button" className="btn btn-primary">Sign Up</a>
          </div>
        </div>
      </div>
    </div>

      </div >
      <div className='d-flex justify-content-center align-items-center'>
          <h1 className="text-white fs-1 fw-bold mb-4 fst-italic" style={{ fontFamily: "Edu NSW ACT Cursive, cursive" }}>
            AlmaSphere
          </h1>
        </div>
        <div className='d-flex justify-content-center align-items-center'>
            <Typewriter 
            options={{
               strings: ['Welcome to AlmaSphere', 'Connect Alumni', 'Build Mentorship'],
              autoStart: true,
              loop: true,
              wrapperClassName: 'text-white pt-4 fs-4'
            }}
          />
        </div>
        <div className='mt-4 d-flex justify-content-center align-items-center'>
          <p className='text-center text-white fs-4 fw-normal pb-1 opacity-75'>Reconnect with peers, discover career opportunities, mentor the <br></br> next generation, and stay connected to the community that shaped you.</p>
          
          
        </div>

        <div className='d-flex justify-content-center align-items-center pt-4'>
          <button type="button pb-3 " className="btn  me-2 me-4 btn-lg mb-5 my-custom-button  shadow fw-bold px-3" style={{backgroundColor: '#3b82f6', color: '#ffffff'}}>Connect to the Sphere</button>
          <button type="button pb-3 " className="btn btn-light ms-3 btn-lg mb-5 my-custom-button  shadowfw-bold px-3" style={{color: "#3b82f6"}}>Learn More</button>
        </div>
    </div>
    <div className='mt-5 d-flex justify-content-center align-items-center'>
          <h1 className=' fs-1 fw-bold mb-4'>Everything Your Alumni Network Needs</h1>
    </div>
    <div className='mt-2 d-flex justify-content-center align-items-center'>
          <p className=' fs-4 fw-semibold mb-4 text-muted'>Powerful features to foster a thriving community.</p>
    </div>

    <section id="features" className="container text-center my-5 ">
    {/* This is the corrected section with proper JSX syntax */}
    <div className="row g-4 mb-5">
        {/* Feature 1: Smart Directory */}
        <div className="col-lg-4 col-md-6 fade-in-up mb-5">
            <div className="card h-100 border-0 shadow-lg p-4 feature-card">
                <div className="card-body">
                    <div className="bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: '64px', height: '64px' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
                            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                        </svg>
                    </div>
                    <h3 className="fs-4 fw-semibold mb-2">Smart Directory</h3>
                    <p className="text-secondary">Find alumni by name, location, company, or skillset with our powerful and intuitive search engine.</p>
                </div>
            </div>
        </div>

        {/* Feature 2: Event Management */}
        <div className="col-lg-4 col-md-6 fade-in-up delay-1 mb-5" >
            <div className="card h-100 border-0 shadow-lg p-4 feature-card">
                <div className="card-body">
                    <div className="bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: '64px', height: '64px' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-calendar-event" viewBox="0 0 16 16">
                            <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/>
                            <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
                        </svg>
                    </div>
                    <h3 className="fs-4 fw-semibold mb-2">Event Management</h3>
                    <p className="text-secondary">From virtual webinars to in-person meetups, create and manage events that bring your community together.</p>
                </div>
            </div>
        </div>

        {/* Feature 3: Mentorship Hub */}
        <div className="col-lg-4 col-md-6 fade-in-up delay-2 mb-5">
            <div className="card h-100 border-0 shadow-lg p-4 feature-card" >
                <div className="card-body">
                    <div className="bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center rounded-circle mb-4" style={{ width: '64px', height: '64px' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-people-fill" viewBox="0 0 16 16">
                            <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                            <path fillRule="evenodd" d="M5.216 14A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
                        </svg>
                    </div>
                    <h3 className="fs-4 fw-semibold mb-2">Mentorship Hub</h3>
                    <p className="text-secondary">Enable meaningful connections by allowing students to request mentorship from experienced alumni.</p>
                </div>
            </div>
        </div>
    </div>
  </section>
  
    </>
  )
}
