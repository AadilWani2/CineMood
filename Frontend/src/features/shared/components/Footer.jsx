function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        © {new Date().getFullYear()} MoodCinema. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;