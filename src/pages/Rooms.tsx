import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Coffee, Car, Tv, Bath, Users, Bed, Star } from 'lucide-react';

const Rooms = () => {
  const [filter, setFilter] = useState('all');

  const rooms = [
    {
      id: 1,
      name: 'Standard Room',
      category: 'standard',
      price: 149,
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      capacity: 2,
      bed: 'Queen Bed',
      size: '35 sqm',
      features: ['Free Wi-Fi', 'Air Conditioning', 'Mini Bar', 'Room Service', 'City View'],
      amenities: [Wifi, Coffee, Tv, Bath],
      rating: 4.5,
      description: 'Comfortable and elegant rooms designed for the modern traveler.'
    },
    {
      id: 2,
      name: 'Deluxe Suite',
      category: 'suite',
      price: 299,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      capacity: 4,
      bed: 'King Bed',
      size: '65 sqm',
      features: ['Free Wi-Fi', 'Premium TV', 'Mini Bar', 'Room Service', 'City View', 'Work Desk', 'Balcony'],
      amenities: [Wifi, Coffee, Tv, Bath, Car],
      rating: 4.8,
      description: 'Spacious suites with separate living areas and premium amenities.'
    },
    {
      id: 3,
      name: 'Executive Room',
      category: 'executive',
      price: 199,
      image: 'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      capacity: 2,
      bed: 'King Bed',
      size: '45 sqm',
      features: ['Free Wi-Fi', 'Work Desk', 'Premium TV', 'Mini Bar', 'Room Service', 'Business Center Access'],
      amenities: [Wifi, Coffee, Tv, Bath],
      rating: 4.7,
      description: 'Perfect for business travelers with enhanced work facilities.'
    },
    {
      id: 4,
      name: 'Presidential Suite',
      category: 'presidential',
      price: 599,
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      capacity: 6,
      bed: 'Master Suite',
      size: '120 sqm',
      features: ['Free Wi-Fi', 'Living Room', 'Dining Area', 'Kitchen', 'Private Balcony', 'Butler Service', 'Panoramic View'],
      amenities: [Wifi, Coffee, Tv, Bath, Car],
      rating: 5.0,
      description: 'Ultimate luxury with unparalleled space and premium services.'
    },
    {
      id: 5,
      name: 'Family Room',
      category: 'family',
      price: 249,
      image: 'https://images.pexels.com/photos/6489663/pexels-photo-6489663.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/6489663/pexels-photo-6489663.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      capacity: 4,
      bed: 'Two Queen Beds',
      size: '55 sqm',
      features: ['Free Wi-Fi', 'Connecting Rooms', 'Mini Fridge', 'Game Console', 'Family Amenities', 'Pool Access'],
      amenities: [Wifi, Coffee, Tv, Bath],
      rating: 4.6,
      description: 'Spacious rooms designed for families with children-friendly amenities.'
    },
    {
      id: 6,
      name: 'Penthouse Suite',
      category: 'presidential',
      price: 899,
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      capacity: 8,
      bed: 'Master Suite + Guest Room',
      size: '200 sqm',
      features: ['Free Wi-Fi', 'Private Terrace', 'Jacuzzi', 'Personal Chef', 'Limousine Service', 'VIP Check-in'],
      amenities: [Wifi, Coffee, Tv, Bath, Car],
      rating: 5.0,
      description: 'The epitome of luxury living with exclusive services and amenities.'
    }
  ];

  const categories = [
    { key: 'all', label: 'All Rooms' },
    { key: 'standard', label: 'Standard' },
    { key: 'executive', label: 'Executive' },
    { key: 'suite', label: 'Suites' },
    { key: 'family', label: 'Family' },
    { key: 'presidential', label: 'Presidential' }
  ];

  const filteredRooms = filter === 'all' ? rooms : rooms.filter(room => room.category === filter);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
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
            src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Luxury room"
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
            Luxury Accommodations
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            Discover our collection of beautifully appointed rooms and suites, each designed to provide the ultimate in comfort and elegance.
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category.key}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  filter === category.key
                    ? 'bg-yellow-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-yellow-100 hover:text-yellow-800'
                }`}
                onClick={() => setFilter(category.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-600 text-white px-4 py-2 rounded-full font-bold text-lg">
                    ${room.price}/night
                  </div>
                  <div className="absolute top-4 left-4 flex items-center bg-white/90 px-3 py-1 rounded-full">
                    <Star className="text-yellow-600 fill-current" size={16} />
                    <span className="ml-1 font-semibold text-sm">{room.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{room.name}</h3>
                    <div className="flex items-center text-gray-600">
                      <Users size={16} className="mr-1" />
                      <span className="text-sm">{room.capacity}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{room.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Bed size={16} className="mr-2 text-yellow-600" />
                      {room.bed}
                    </div>
                    <div className="flex items-center">
                      <span className="w-4 h-4 mr-2 text-yellow-600">📐</span>
                      {room.size}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mb-6">
                    {room.amenities.map((Icon, idx) => (
                      <div
                        key={idx}
                        className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center"
                      >
                        <Icon size={16} className="text-yellow-600" />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 mb-6">
                    {room.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-yellow-600 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                    {room.features.length > 3 && (
                      <div className="text-sm text-gray-500 font-medium">
                        +{room.features.length - 3} more amenities
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      className="flex-1 bg-yellow-600 text-white py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Book Now
                    </motion.button>
                    <motion.button
                      className="px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-yellow-600 hover:text-yellow-600 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Rooms;