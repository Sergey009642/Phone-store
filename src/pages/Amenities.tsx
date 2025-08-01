import React from 'react';
import { motion } from 'framer-motion';
import { 
  Waves, 
  Utensils, 
  Dumbbell, 
  Car, 
  Wifi, 
  Coffee, 
  Users, 
  Sparkles,
  TreePine,
  Wine,
  Baby,
  Briefcase
} from 'lucide-react';

const Amenities = () => {
  const amenities = [
    {
      icon: Waves,
      title: 'Rooftop Pool & Bar',
      description: 'Enjoy our infinity pool with stunning city views and signature cocktails at our rooftop bar.',
      image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Infinity Pool', 'Pool Bar', 'City Views', 'Cabanas', 'Pool Service'],
      hours: '6:00 AM - 10:00 PM'
    },
    {
      icon: Utensils,
      title: 'Fine Dining Restaurant',
      description: 'Savor exquisite cuisine crafted by award-winning chefs using the finest ingredients.',
      image: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Fine Dining', 'Wine Cellar', 'Private Dining', 'Chef\'s Table', 'Vegan Options'],
      hours: '6:00 AM - 11:00 PM'
    },
    {
      icon: Sparkles,
      title: 'Luxury Spa & Wellness',
      description: 'Rejuvenate your body and mind with our comprehensive spa treatments and wellness programs.',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Massage Therapy', 'Facial Treatments', 'Sauna', 'Steam Room', 'Meditation Room'],
      hours: '7:00 AM - 9:00 PM'
    },
    {
      icon: Dumbbell,
      title: 'State-of-the-Art Fitness Center',
      description: 'Maintain your fitness routine with our modern equipment and personal training services.',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Premium Equipment', 'Personal Training', 'Group Classes', 'Yoga Studio', '24/7 Access'],
      hours: '24/7'
    },
    {
      icon: Users,
      title: 'Event & Conference Facilities',
      description: 'Host memorable events in our elegant ballrooms and modern conference rooms.',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Grand Ballroom', 'Meeting Rooms', 'AV Equipment', 'Catering Services', 'Event Planning'],
      hours: 'By Appointment'
    },
    {
      icon: Car,
      title: 'Valet Parking & Transportation',
      description: 'Convenient valet parking and luxury transportation services for our guests.',
      image: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Valet Parking', 'Airport Transfers', 'City Tours', 'Luxury Vehicles', '24/7 Service'],
      hours: '24/7'
    }
  ];

  const services = [
    {
      icon: Wifi,
      title: 'Complimentary Wi-Fi',
      description: 'High-speed internet access throughout the hotel'
    },
    {
      icon: Coffee,
      title: '24/7 Room Service',
      description: 'Delicious meals and beverages delivered to your room'
    },
    {
      icon: TreePine,
      title: 'Garden Terrace',
      description: 'Peaceful outdoor spaces with beautiful landscaping'
    },
    {
      icon: Wine,
      title: 'Wine Tasting',
      description: 'Curated wine experiences with our sommelier'
    },
    {
      icon: Baby,
      title: 'Kids Club',
      description: 'Supervised activities and entertainment for children'
    },
    {
      icon: Briefcase,
      title: 'Business Center',
      description: 'Fully equipped workspace with printing and meeting facilities'
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      {/* Header */}
      <section className="relative py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hotel amenities"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            World-Class Amenities
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            Experience luxury at every turn with our comprehensive collection of premium amenities and services designed to exceed your expectations.
          </motion.p>
        </div>
      </section>

      {/* Main Amenities */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="space-y-20"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {amenities.map((amenity, index) => (
              <motion.div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
                variants={fadeInUp}
              >
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <motion.div
                    className="relative overflow-hidden rounded-xl shadow-lg group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={amenity.image}
                      alt={amenity.title}
                      className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <motion.div
                    className="inline-flex items-center justify-center w-16 h-16 bg-yellow-600 text-white rounded-full mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <amenity.icon size={32} />
                  </motion.div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{amenity.title}</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">{amenity.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {amenity.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center text-gray-600">
                    <span className="font-semibold mr-2">Hours:</span>
                    {amenity.hours}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Additional Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover more ways we make your stay exceptional with our comprehensive range of services.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center group"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full mb-6 group-hover:bg-yellow-600 group-hover:text-white transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <service.icon size={24} />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl font-bold mb-6"
              variants={fadeInUp}
            >
              Ready to Experience Luxury?
            </motion.h2>
            <motion.p
              className="text-xl text-gray-300 mb-8"
              variants={fadeInUp}
            >
              Book your stay today and enjoy access to all our world-class amenities and services.
            </motion.p>
            <motion.button
              className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Your Stay Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Amenities;