export default function Home() {
  return (
    <>
      <nav>
        <div className="container">
          <h2>Study Time Tracker</h2>
        </div>
      </nav>

      <div className="hero">
        <div>
          <h1>Study Time Tracker</h1>
          <p>Track your study sessions, set goals, and analyze progress for maximum academic success.</p>
          <a href="#contact" className="btn">Get Started</a>
        </div>
      </div>

      <section>
        <div className="container">
          <h2>Features</h2>
          <div className="grid">
            <div className="card"><h3>Time Tracking</h3><p>Start, pause, and categorize study sessions for organized tracking.</p></div>
        <div className="card"><h3>Goal Setting</h3><p>Set daily, weekly, or monthly study time goals and track progress.</p></div>
        <div className="card"><h3>Analytics Dashboard</h3><p>Get insights with graphs, trends, and detailed study patterns.</p></div>
        <div className="card"><h3>Task Management</h3><p>Create and prioritize tasks to streamline your study workflow.</p></div>
        <div className="card"><h3>Focus Mode</h3><p>Block distractions and receive gentle reminders to stay on track.</p></div>
        <div className="card"><h3>Custom Themes</h3><p>Personalize your interface with unique themes and layouts.</p></div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="grid">
            <div className="card"><h3>Progress Tracking</h3><p>Monitor your study time and analyze productivity trends for improvement.</p></div>
        <div className="card"><h3>Goal Achievement</h3><p>Set and complete academic goals to stay motivated and organized.</p></div>
        <div className="card"><h3>Community Insights</h3><p>Share progress, compete with friends, and learn from study tips.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>What People Say</h2>
          <div className="grid">
            <div className="card testimonial"><p>"This tool helped me plan and focus better during exams. Highly recommended!"</p><h4>Emily Johnson</h4><span>College Student</span></div>
        <div className="card testimonial"><p>"The analytics and focus mode transformed my study habits completely!"</p><h4>Michael Smith</h4><span>Online Learner</span></div>
        <div className="card testimonial"><p>"Great for encouraging students to stay on track and manage their time."</p><h4>Sarah Lee</h4><span>High School Teacher</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about">
            <h2>About Us</h2>
            <p>Study Time Tracker is designed to empower learners with tools to optimize study sessions, analyze performance, and achieve their goals efficiently.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="cta">
            <h2>Start tracking your study time today!</h2>
            <a href="#" className="btn">Contact Us</a>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 Study Time Tracker. All rights reserved.</p>
      </footer>
    </>
  );
}