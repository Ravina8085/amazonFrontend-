const Footer = () => {
  return (
    <footer className="bg-[#232F3E] text-white mt-10">
      <div
        className="bg-[#37475A] text-center py-3 text-sm cursor-pointer hover:bg-[#485769]"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="font-bold mb-3">Get to Know Us</h4>
          <ul className="space-y-2 text-gray-300">
            <li>About Amazon</li>
            <li>Careers</li>
            <li>Press Releases</li>
            <li>Amazon Science</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">Connect with Us</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">Make Money with Us</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Sell on Amazon</li>
            <li>Sell under Amazon Accelerator</li>
            <li>Protect and Build Your Brand</li>
            <li>Amazon Global Selling</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-3">Let Us Help You</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Your Account</li>
            <li>Returns Centre</li>
            <li>100% Purchase Protection</li>
            <li>Help</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © 2026 Amazon Clone. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
