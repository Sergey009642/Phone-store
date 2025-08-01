import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Heart, Globe, Clock, Star } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, number: '25+', label: 'Awards Won' },
    { icon: Users, number: '10K+', label: 'Happy Guests' },
    { icon: Heart, number: '50+', label: 'Years of Service' },
    { icon: Globe, number: '15', label: 'Countries Served' }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      position: 'General Manager',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: '20+ years in luxury hospitality management with a passion for creating exceptional guest experiences.'
    },
    {
      name: 'Michael Chen',
      position: 'Executive Chef',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Michelin-starred chef bringing innovative culinary experiences to our fine dining restaurant.'
    },
    {
      name: 'Emma Rodriguez',
      position: 'Spa Director',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Wellness expert with expertise in holistic treatments and luxury spa management.'
    },
    {
      name: 'David Thompson',
      position: 'Concierge Manager',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Dedicated to providing personalized service and insider knowledge of the city.'
    }
  ];

  const values = [
    {
      icon: Star,
      title: 'Excellence',
      description: 'We strive for perfection in every detail of your stay, from service to amenities.'
    },
    {
      icon: Heart,
      title: 'Hospitality',
      description: 'Genuine care and warmth in every interaction, making you feel truly welcome.'
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'Committed to environmental responsibility and sustainable luxury practices.'
    },
    {
      icon: Clock,
      title: 'Innovation',
      description: 'Continuously evolving to meet the changing needs of modern travelers.'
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
            src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hotel lobby"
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
            About Grand Hotel
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            Discover the story behind our commitment to luxury, service, and creating unforgettable experiences for our guests.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 1975, Grand Hotel has been a beacon of luxury and hospitality in the heart of the city for nearly five decades. What started as a vision to create an extraordinary hospitality experience has evolved into an award-winning destination that consistently exceeds guest expectations.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our commitment to excellence is reflected in every aspect of our service, from our elegantly appointed rooms and world-class amenities to our dedicated team of hospitality professionals who go above and beyond to ensure your stay is nothing short of exceptional.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, Grand Hotel stands as a testament to timeless elegance and modern luxury, welcoming guests from around the world to experience the perfect blend of comfort, sophistication, and personalized service.
              </p>
            </motion.div>

            <motion.div
              className="relative"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <img
                src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Hotel history"
                className="w-full h-96 object-cover rounded-xl shadow-lg"
              />
              <motion.div
                className="absolute -bottom-6 -right-6 bg-yellow-600 text-white p-6 rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm font-semibold">Years of Excellence</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and the trust our guests place in us.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={fadeInUp}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 bg-yellow-600 text-white rounded-full mb-4 group-hover:bg-yellow-700 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <stat.icon size={32} />
                </motion.div>
                <motion.h3
                  className="text-4xl font-bold text-gray-900 mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and shape the experience we create for our guests.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow group"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full mb-6 group-hover:bg-yellow-600 group-hover:text-white transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <value.icon size={24} />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate professionals behind your exceptional experience at Grand Hotel.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-yellow-600 font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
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
              Experience the Grand Hotel Difference
            </motion.h2>
            <motion.p
              className="text-xl text-gray-300 mb-8"
              variants={fadeInUp}
            >
              Join thousands of satisfied guests who have made Grand Hotel their preferred choice for luxury accommodation.
            </motion.p>
            <motion.button
              className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Your Stay Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;