import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Headphones, Watch, Tablet } from 'lucide-react';

const categories = [
  {
    name: 'Smartphones',
    icon: Smartphone,
    link: '/products?category=smartphones',
    color: 'from-blue-500 to-blue-600',
    description: 'Latest iPhone, Samsung, Xiaomi & more',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Accessories',
    icon: Headphones,
    link: '/products?category=accessories',
    color: 'from-purple-500 to-purple-600',
    description: 'Cases, chargers, headphones',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Smartwatches',
    icon: Watch,
    link: '/products?category=smartwatches',
    color: 'from-green-500 to-green-600',
    description: 'Apple Watch, Galaxy Watch & more',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Tablets',
    icon: Tablet,
    link: '/products?category=tablets',
    color: 'from-orange-500 to-orange-600',
    description: 'iPad, Galaxy Tab, Android tablets',
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
];

const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our extensive collection organized by product categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.name}
                to={category.link}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Background Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <div className={`inline-flex w-12 h-12 rounded-full bg-gradient-to-r ${category.color} items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-300 transition-colors duration-300">
                    {category.name}
                  </h3>
                  
                  <p className="text-sm text-gray-200 group-hover:text-white transition-colors duration-300">
                    {category.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 rounded-2xl transition-colors duration-300"></div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;