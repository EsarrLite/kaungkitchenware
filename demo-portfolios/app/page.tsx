import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Phone, MessageCircle, Facebook, Star } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Premium Kitchenware
                <span className="block text-orange-200">for Your Home</span>
              </h1>
              <p className="text-xl text-orange-100 max-w-lg">
                Discover our curated collection of high-quality kitchen essentials. 
                From professional knives to elegant dinnerware, we have everything you need.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/products"
                  className="bg-white text-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors duration-200 text-center"
                >
                  Shop Now
                </Link>
                <div className="flex space-x-4">
                  <a
                    href="tel:+959123456789"
                    className="flex items-center space-x-2 bg-orange-400 hover:bg-orange-500 px-6 py-3 rounded-lg transition-colors duration-200"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href="viber://chat?number=959123456789"
                    className="flex items-center space-x-2 bg-orange-400 hover:bg-orange-500 px-6 py-3 rounded-lg transition-colors duration-200"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Viber</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">500+</div>
                    <div className="text-sm text-orange-200">Products</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">1000+</div>
                    <div className="text-sm text-orange-200">Happy Customers</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">5★</div>
                    <div className="text-sm text-orange-200">Rating</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">24/7</div>
                    <div className="text-sm text-orange-200">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Why Choose KitchenCraft?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                We source only the finest materials and work with trusted manufacturers to ensure every product meets our high standards.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Easy Ordering</h3>
              <p className="text-gray-600">
                Order through phone, Viber, or Facebook. Our friendly team is always ready to help you find the perfect kitchenware.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Expert Support</h3>
              <p className="text-gray-600">
                Get personalized recommendations and expert advice from our knowledgeable team to make the right choice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
}
