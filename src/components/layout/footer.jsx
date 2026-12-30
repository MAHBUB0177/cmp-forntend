import React from "react";

const addressLines = [
  "113/3, Road: 02, Niketon,",
  "Gulshan 1, Dhaka 1212, Bangladesh",
];

const QuickLink = ["home", "About", "Course"];
const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-950 text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="grid gap-10 md:grid-cols-3">
            {/* Logo */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Company</h3>
              <p className="text-sm text-gray-400  max-w-sm">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been Lorem Ipsum is simply dummy text
                of the printing and typesetting industry. Lorem Ipsum has been
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Contact</h3>

              <div className="space-y-2 text-gray-400">
                {Array.isArray(addressLines) &&
                  addressLines.map((line, index) => <p key={index}>{line}</p>)}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">Quick Link</h3>

              <div className="space-y-1 text-gray-400">
                {Array.isArray(QuickLink) &&
                  QuickLink.map((line, index) => <p key={index}>{line}</p>)}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} . All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
