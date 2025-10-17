import { IoMdMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    // <footer className="mt-16 border-t bg-black text-gray-700 z-10">
    //   <div className="text-gray-400 mx-auto max-w-6xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
    //     {/* About Section */}
    //     <div>
    //       <h3 className=" font-bold mb-2">Sanitary Wares</h3>
    //       <p className="text-xs">
    //         Sanitary Wares is your trusted online store for premium bathroom and kitchen fixtures. We provide high-quality products with a focus on durability, design, and affordability.
    //       </p>
    //     </div>

    //     {/* Quick Links */}
    //     <div className="ml-20">
    //       <h3 className=" font-bold mb-2">Quick Links</h3>
    //       <ul className="text-xs space-y-1">
    //         <li>
    //           <a href="/" className="hover:text-rose-600 transition-colors">
    //             Home
    //           </a>
    //         </li>
    //         <li>
    //           <a href="/products" className="hover:text-rose-600 transition-colors">
    //             Products
    //           </a>
    //         </li>
    //         <li>
    //           <a href="/contact" className="hover:text-rose-600 transition-colors">
    //             Contact Us
    //           </a>
    //         </li>
    //         <li>
    //           <a href="/about" className="hover:text-rose-600 transition-colors">
    //             About Us
    //           </a>
    //         </li>
    //       </ul>
    //     </div>

    //     {/* Contact Info */}
    //     <div className="ml-10">
    //       <h3 className=" font-bold mb-2">Contact</h3>
    //       <p className="text-xs">Email: support@sanitarywares.com</p>
    //       <p className="text-xs">Phone: +91 9650619736</p>
    //       <p className="text-xs">Address: Sector 31, Nithari, Noida, India</p>
    //     </div>
    //   </div>

    //   <div className="mx-auto max-w-6xl p-4 text-center text-sm text-gray-500 border-t border-gray-700">
    //     © {new Date().getFullYear()} Sanitary Wares. All rights reserved.
    //   </div>
    // </footer>

    <footer className="mt-16 border-t bg-black text-gray-500 z-10">
      <div className="max-w-3xl mx-auto w-full grid grid-cols-2 md:grid-cols-3 gap-8 text-sm my-5">
        {/* About Section */}
        <div>
          <h3 className="text-white font-bold mb-2">Sanitary Wares</h3>
          <p className="text-xs">
            Sanitary Wares is your trusted online store for premium bathroom and kitchen fixtures.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h3 className="text-white font-bold mb-2">Quick Links</h3>
          <ul className="text-xs space-y-1">
            <li>
              <a href="/" className="hover:text-rose-600 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="/products"
                className="hover:text-rose-600 transition-colors"
              >
                Products
              </a>
            </li>
            
          </ul>
        </div>

        {/* Contact details */}
        <div className="space-y-2">
          <h3 className="text-white font-bold mb-2">Contact</h3>
          <p className="text-xs flex gap-1 items-center"><IoMdMail />Email: support@sanitarywares.com</p>
          <p className="text-xs flex gap-1 items-center"><FaPhoneAlt />Phone: +91 9650619736</p>
          <p className="text-xs flex gap-1 items-center"><FaMapMarkerAlt />Address: Sector 31, Nithari, Noida, India</p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl p-4 text-center text-sm text-gray-500 border-t border-gray-700">
        © {new Date().getFullYear()} Sanitary Wares. All rights reserved.
      </div>
    </footer>
  );
}
