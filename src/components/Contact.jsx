import React from 'react';
import '../assets/all css/Contact.css';
function Contact() {
  return (
    <>
      <div className="contact-us">
        <h1>CONTACT<strong> US</strong> <span class="line"></span></h1>
        <div className="container my-3">
          <div className="row">
            <div className="col-6">
              <img src="https://thumbs.dreamstime.com/b/young-businessman-working-office-22047576.jpg" alt="Contact Us" className='img-fluid' />
            </div>
            <div className="col-6">
              <form action="" className='get-form'>
                <h4>Get in Touch</h4>
                <input className='get-input' type="text" name='name' placeholder='Your Name' />
                <input className='get-input' type="email" name='email' placeholder='Your Email' />
                <textarea className='get-textarea' name='message' placeholder='Your Message'></textarea>
                <button className='get-button' type='submit'>Submit</button>
              </form>
            </div>
          </div>
        </div>



        <div className="subscribe-section mb-5 ">
          <p className="subscribe-small">
            Join the Chlothzy Style Community
          </p>
          <h2 className="subscribe-title">Subscribe now & get 20% off</h2>
          <p className="subscribe-desc">
            Chlothzy Fashion – Where Style Meets Confidence.
          </p>
          <form aria-label="Subscribe form" className="subscribe-form">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              required
            />
            <button className='get-button-2' type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Contact