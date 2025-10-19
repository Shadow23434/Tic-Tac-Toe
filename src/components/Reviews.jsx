import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import Title from './Title';
import Button from './Button';

const reviews = [
  {
    id: 1,
    name: "Robin Ayala Doe",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
    text: "Love the clean design and the Al is quite challenging! Great for passing time",
  },
  {
    id: 2,
    name: "John De marli",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    text: "Single-player mode is fantastic.It's my go-to game for playing with friends during breaks",
  },
  {
    id: 3,
    name: "Rowhan Smith",
    image: "https://randomuser.me/api/portraits/men/90.jpg",
    text: "Simple yet addictive The customizable themes are a nice touch",
  },
  {
    id: 4,
    name: "Sarah Johnson",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    text: "It's amazing how something so simple can be so mentally stimulating. Highly recommend",
  },
  {
    id: 5,
    name: "Michael Chen",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Works flawlessly No unnecessary gimmicks, just pure Tic Tac Toe",
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="px-4 py-8 max-w-7xl mx-auto">
      {/* Title */}
      <Title textSize="text-3xl md:text-4xl" color="#F140BA" className='mb-12'>REVIEWS</Title>

      {/* Content */}
      <motion.div
        variants={fadeIn('up', 0.5)}
        className="relative"
      >
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="reviews-swiper"
        >
          {reviews.map((testimonial, index) => (
            <SwiperSlide key={testimonial.id} className='h-full'>
              <motion.div
                variants={fadeIn('up', 0.3 * (index + 1))}
                className="text-center p-4 rounded-lg shadow-md h-full flex flex-col bg-gradient-to-b from-[#08012a] to-[#09304a]"
              >
                <motion.div
                  variants={fadeIn('down', 0.4 * (index + 1))}
                  className="w-24 h-24 mx-auto mb-4"
                >
                  <motion.img
                    variants={fadeIn('up', 0.5 * (index + 1))}
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover rounded-full"
                  />
                </motion.div>
                <motion.div
                  variants={fadeIn('up', 0.4 * (index + 1))}
                  className="flex justify-center mb-2"
                >
                  {[...Array(5)].map((_, starIndex) => (
                    <motion.span
                      key={starIndex}
                      variants={fadeIn('up', 0.1 * starIndex)}
                      className="text-yellow-300"
                    >
                      ★
                    </motion.span>
                  ))}
                </motion.div>
                <motion.h3
                  variants={textVariant(0.3)}
                  className="font-semibold text-xl text-white mb-3"
                >
                  {testimonial.name}
                </motion.h3>
                <motion.p
                  variants={fadeIn('up', 0.6 * (index + 1))}
                  className="text-white/80"
                >
                  {testimonial.text}
                </motion.p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <motion.div
          variants={fadeIn('up', 0.7)}
          className="flex justify-center gap-4 mt-8 pb-4"
        >
          {/* Left */}
          <motion.button
            variants={fadeIn('right', 0.8)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="swiper-button-prev-custom w-12 h-12 rounded-full border border-white text-white flex items-center justify-center hover:bg-[#F140BA] hover:text-white cursor-pointer transition-colors"
          >
            <BsChevronLeft className="w-6 h-6" />
          </motion.button>

          {/* Right */}
          <motion.button
            variants={fadeIn('left', 0.8)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="swiper-button-next-custom w-12 h-12 rounded-full border border-white text-white flex items-center justify-center hover:bg-[#F140BA] hover:text-white cursor-pointer transition-colors"
          >
            <BsChevronRight className="w-6 h-6" />
          </motion.button>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Reviews;
