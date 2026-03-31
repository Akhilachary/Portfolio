import "./Contact.css"

const Contact = () => {
  return (
    <div className="contact" id="contact">
      <h1>Contact Me</h1>

      <div className="contact-container">

        <form
          className="contact-right"
          onSubmit={(e) => {
            e.preventDefault()
            alert("Message sent successfully!")
          }}
        >
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>

          <button type="submit">Send Message</button>
        </form>

      </div>
    </div>
  )
}

export default Contact