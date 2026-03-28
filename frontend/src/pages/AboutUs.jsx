import React from 'react';
import { MapPinIcon, PhoneIcon, ClockIcon } from '@heroicons/react/24/outline';

function AboutUs() {
    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-16 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden">
                    <div className="relative h-64 sm:h-80 md:h-96 w-full">
                        <img 
                            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80" 
                            alt="Restaurant Interior" 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg text-center px-4">
                                About Shreya Food Corner
                            </h1>
                        </div>
                    </div>
                    
                    <div className="p-8 md:p-12 lg:p-16">
                        <div className="max-w-4xl mx-auto space-y-12">
                            {/* Introduction */}
                            <div className="text-lg md:text-xl text-gray-700 dark:text-gray-300 space-y-6">
                                <p className="font-medium text-xl md:text-2xl text-primary-600 dark:text-primary-500">
                                    A little corner of home in the heart of Malad West.
                                </p>
                                <p className="leading-relaxed">
                                    Situated at <strong>Kalpataru Plaza, Shop No. 2, SV Road, Chincholi Bunder, Malad West</strong>, Shreya Food Corner brings you freshly prepared home-style meals, snacks, pizzas, burgers and catering services every day. We believe great food begins with quality ingredients and honest cooking — just like your own kitchen.
                                </p>
                            </div>

                            {/* Info Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-gray-100 dark:border-gray-800">
                                {/* Address */}
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-500">
                                        <MapPinIcon className="h-6 w-6" />
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Address</h3>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                        Kalpataru Plaza, Shop No. 2,<br />
                                        Ground Floor, Near Hotel Green Tadka,<br />
                                        SV Road, Chincholi Bunder,<br />
                                        Malad West, Mumbai – 400 064
                                    </p>
                                </div>

                                {/* Contact */}
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-500">
                                        <PhoneIcon className="h-6 w-6" />
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Contact</h3>
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400 space-y-2">
                                        <p>+91 9372201961</p>
                                        <p>shreyafoodcorner@gmail.com</p>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-500">
                                        <ClockIcon className="h-6 w-6" />
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Hours</h3>
                                    </div>
                                    <div className="text-gray-600 dark:text-gray-400 space-y-2">
                                        <p>Mon–Sat: 7:00 AM – 9:00 PM</p>
                                        <p>Sunday: 8:00 AM – 6:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutUs;
