export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p>© {new Date().getFullYear()} Mohammed Adnan. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="https://github.com/" target="_blank" className="hover:text-white">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" className="hover:text-white">LinkedIn</a>
          <a href="mailto:mohammedadnan036@gmail.com" className="hover:text-white">Email</a>
        </div>
      </div>
    </footer>
  );
}
