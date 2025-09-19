import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
        <p className="text-gray-600 mb-10">
          Interested in collaborating or have a project idea? Let’s connect!
        </p>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row justify-center gap-10 mb-12">
          <a
            href="mailto:mohammedadnan036@gmail.com"
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
          >
            <FaEnvelope size={22} /> mohammedadnan036@gmail.com
          </a>
          <a
            href="https://github.com/your-username"
            target="_blank"
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
          >
            <FaGithub size={22} /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/your-linkedin"
            target="_blank"
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
          >
            <FaLinkedin size={22} /> LinkedIn
          </a>
        </div>

        {/* Contact Form (Netlify ready) */}
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          className="max-w-2xl mx-auto bg-gray-50 p-8 rounded-xl shadow-md"
        >
          <input type="hidden" name="form-name" value="contact" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full px-4 py-3 border rounded-lg mb-6 focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            className="w-full px-4 py-3 border rounded-lg mb-6 focus:ring-2 focus:ring-blue-500"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
