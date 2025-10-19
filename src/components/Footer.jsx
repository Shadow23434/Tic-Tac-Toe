import Logo from "./Logo"
import Title from "./Title";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: 'About', href: '#' },
      { name: 'Terms of Use', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'How it Works', href: '#' },
      { name: 'Contact Us', href: '#' },
    ],
    getHelp: [
      { name: 'Support Carrer', href: '#' },
      { name: '24h Service', href: '#' },
      { name: 'Quick Chat', href: '#' },
    ],
    support: [
      { name: 'FAQ', href: '#' },
      { name: 'Policy', href: '#' },
      { name: 'Business', href: '#' },
    ],
    contact: [
      { name: 'WhatsApp', href: '#' },
      { name: 'Support 24', href: '#' },
    ],
  }

  return (
    <motion.footer
      variants={fadeIn('up', 0.2)}
      initial="hidden"
      whileInView="show"
      className="bg-[#21074B]/90"
    >
      <div className="section-container">
        <motion.div
          variants={fadeIn('up', 0.3)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          {/* Brand Column */}
          <motion.div
            variants={fadeIn('right', 0.4)}
            className="lg:col-span-4 mt-4 ml-4"
          >
            <motion.div
              variants={fadeIn('down', 0.5)}
              className="flex items-center gap-4 mb-6"
            >
              <Logo onClick={() => {
                navigate("/")
                setActiveLink("#home")
                window.scrollTo({ top: 0, behavior: "smooth" });
              }} />
              <Title shadowColor="#3BFDFC">Tic Tac Toe</Title>
            </motion.div>
            <motion.p
              variants={fadeIn('up', 0.6)}
              className="text-white/80 mb-6"
            >
              Tic Tac Toe is a platform for having fun the probability of winning playing this game cannot be considered the same as winning in real life games, game is available to audiences over 6 years of age enjoy playing this free game
            </motion.p>
            <motion.div
              variants={fadeIn('up', 0.7)}
              className="flex gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-[#F140BA]/80 rounded-full flex items-center justify-center text-white/50 hover:bg-[#F140BA] hover:text-white transition-all"
              >
                <FaFacebookF className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-[#F140BA]/80 rounded-full flex items-center justify-center text-white/50 hover:bg-[#F140BA] hover:text-white transition-all"
              >
                <FaTwitter className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-[#F140BA]/80 rounded-full flex items-center justify-center text-white/50 hover:bg-[#F140BA] hover:text-white transition-all"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Links Columns */}
          <motion.div
            variants={fadeIn('left', 0.4)}
            className="lg:col-span-8 mt-4"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
                <motion.div
                  key={category}
                  variants={fadeIn('up', 0.3 * (categoryIndex + 1))}
                >
                  <motion.h3
                    variants={textVariant(0.2)}
                    className="text-lg font-medium mb-4 text-white"
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </motion.h3>
                  <motion.ul
                    variants={fadeIn('up', 0.4)}
                    className="space-y-3"
                  >
                    {links.map((link, index) => (
                      <motion.li
                        key={index}
                        variants={fadeIn('up', 0.1 * (index + 1))}
                      >
                        <motion.a
                          whileHover={{ x: 5 }}
                          href={link.href}
                          className="text-white/80 hover:text-white"
                        >
                          {link.name}
                        </motion.a>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          variants={fadeIn('up', 0.8)}
          className="border-t border-[#D72FDE] mt-4 pt-4"
        >
          <motion.div
            variants={fadeIn('up', 0.9)}
            className="flex flex-col md:flex-row justify-between items-center gap-4 mx-4 pb-4"
          >
            <motion.p
              variants={fadeIn('right', 1.0)}
              className="text-white/80 text-sm"
            >
              Copyright © {new Date().getFullYear()} frontendcode.com
            </motion.p>
            <motion.p
              variants={fadeIn('left', 1.0)}
              className="text-white/80 text-sm"
            >
              Created by Shadow
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer