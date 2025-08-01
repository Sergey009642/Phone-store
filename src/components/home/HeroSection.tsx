import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Shield, Truck } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                Discover the
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {' '}Future{' '}
                </span>
                of Mobile
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
                Explore our curated collection of premium smartphones from top brands. 
                Find your perfect device with unbeatable prices and exceptional service.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/products?featured=true"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-300"
              >
                View Deals
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3 text-blue-100">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Smartphone className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Latest Models</p>
                  <p className="text-sm opacity-75">Always Updated</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-blue-100">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Warranty</p>
                  <p className="text-sm opacity-75">Full Protection</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-blue-100">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">Fast Shipping</p>
                  <p className="text-sm opacity-75">Free Delivery</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative lg:ml-8">
            <div className="relative transform rotate-6 hover:rotate-3 transition-transform duration-500">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-2 shadow-2xl">
                <div className="bg-black rounded-2xl overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Premium Smartphone"
                    className="w-full h-96 object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold transform -rotate-12 animate-pulse">
                New Arrival
              </div>
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold transform rotate-12">
                Best Seller
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;