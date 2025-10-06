import React from "react";
import "./EventPlanner.css"; // optional, kung may CSS file ka

function EventPlanner() {
  return (

<div className="event-planner-container">

  {/* Page Header */}
  <header>
    <h1>Welcome to Event Planner</h1>
  </header>

  {/* Section for describing the purpose or overview of the app */}
  <section className="description">
    <p>
      Plan and organize your events effortlessly with <strong>Event Planner</strong>. 
      From birthdays to corporate meetings, we've got you covered.
    </p>
    <button className="get-started-button">Get Started</button>
  </section>

  {/* Section to list or categorize different types of events */}
  <section className="events_categories">

    {/* Social event types */}
    <h2>Social Events</h2>
    <ul>
      <li>Birthday parties</li>
      <li>Anniversary celebrations</li>
      <li>Wedding receptions</li>
      <li>Baby showers</li>
      <li>Graduation parties</li>
      <li>Family reunions</li>
    </ul>

    {/* Entertainment-based events */}
    <h2>Entertainment Events</h2>
    <ul>
      <li>Concerts</li>
      <li>Music festivals</li>
      <li>Film screenings</li>
      <li>Comedy shows</li>
      <li>Art exhibitions</li>
      <li>Cultural events</li>
    </ul>

    {/* Community-focused events */}
    <h2>Community Events</h2>
    <ul>
      <li>Fundraising events</li>
      <li>Charity galas</li>
      <li>Volunteer drives</li>
      <li>Neighborhood block parties</li>
      <li>Community festivals</li>
      <li>Cultural celebrations</li>
    </ul>
  </section>

  {/* Section to highlight app features */}
  <section className="features">
    <h2>Features</h2>
    <ul>
      <li>Easy event creation and management</li>
      <li>Customizable event templates</li>
      <li>Guest list management</li>
      <li>Real-time collaboration</li>
      <li>Reminders and notifications</li>
    </ul>
  </section>

  {/* Section to showcase testimonials */}
  <section className="testimonials">
    <h2>Testimonials</h2>
    
    <div className="testimonial">
      <p>"Event Planner made organizing my wedding a breeze. Highly recommended!"</p>
      <p className="author">- Emily Johnson</p>
    </div>

    <div className="testimonial">
      <p>"I use Event Planner for all my corporate events. It saves me so much time and effort!"</p>
      <p className="author">- John Smith</p>
    </div>
  </section>

  {/* Section for contact information or form */}
  <section className="contact">
    <h2>Contact Us</h2>
    <form>
      <input type="text" placeholder="Name" />
      <input type="email" placeholder="Email" />
      <textarea placeholder="Message"></textarea>
      <button className="submit-button">Send</button>
    </form>
  </section>

</div>
);
}

export default EventPlanner;
