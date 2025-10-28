"use client"
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('about');
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop'
  ]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleAddImage = () => {
    const newImageUrl = prompt('Enter image URL:');
    if (newImageUrl) {
      setImages([...images, newImageUrl]);
    }
  };

  return (
    <div className="min-h-screen text-white p-4 md:p-8" style={{background: 'linear-gradient(180deg, #373E44 -100%, #191B1F 100%)'}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Assignment</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Side - Empty (responsive) */}
          <div className="hidden lg:block"></div>

          {/* Right Side - Widgets */}
          <div className="space-y-6">
            {/* About Me Widget */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-gray-700/50">
              {/* Tabs */}
              <div className="flex bg-black p-2 gap-2 rounded-full shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)]">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`flex-1 px-6 py-3 text-sm font-medium transition-all rounded-full ${
                    activeTab === 'about'
                      ? 'bg-gradient-to-b from-gray-600 to-gray-700 text-white shadow-[0_6px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-2px_6px_rgba(0,0,0,0.3),0_0_15px_rgba(100,100,100,0.3)]'
                      : 'text-gray-400 hover:text-white bg-transparent hover:bg-gray-800/30'
                  }`}
                >
                  About Me
                </button>
                <button
                  onClick={() => setActiveTab('experiences')}
                  className={`flex-1 px-6 py-3 text-sm font-medium transition-all rounded-full ${
                    activeTab === 'experiences'
                      ? 'bg-gradient-to-b from-gray-600 to-gray-700 text-white shadow-[0_6px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-2px_6px_rgba(0,0,0,0.3),0_0_15px_rgba(100,100,100,0.3)]'
                      : 'text-gray-400 hover:text-white bg-transparent hover:bg-gray-800/30'
                  }`}
                >
                  Experiences
                </button>
                <button
                  onClick={() => setActiveTab('recommended')}
                  className={`flex-1 px-6 py-3 text-sm font-medium transition-all rounded-full ${
                    activeTab === 'recommended'
                      ? 'bg-gradient-to-b from-gray-600 to-gray-700 text-white shadow-[0_6px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-2px_6px_rgba(0,0,0,0.3),0_0_15px_rgba(100,100,100,0.3)]'
                      : 'text-gray-400 hover:text-white bg-transparent hover:bg-gray-800/30'
                  }`}
                >
                  Recommended
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {activeTab === 'about' && (
                  <div className="space-y-4 text-gray-300 leading-relaxed">
                    <p>
                      Hello! I'm Dave, your sales rep here from Salesforce. I've been
                      working at this awesome company for 3 years now.
                    </p>
                    <p>
                      I was born and raised in Albany, NY & have been living in Santa
                      Carla for the past 10 years my wife Tiffany and my 4 year old twin
                      daughters - Emma and Ella. Both of them are just starting school,
                      so my calender is usually blocked between 9-10 AM. This is a...
                    </p>
                  </div>
                )}
                {activeTab === 'experiences' && (
                  <div className="text-gray-300">
                    <p className="mb-4">My professional journey includes:</p>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>3 years at Salesforce as Sales Representative</li>
                      <li>Specialized in enterprise client relations</li>
                      <li>Consistent top performer in regional sales</li>
                    </ul>
                  </div>
                )}
                {activeTab === 'recommended' && (
                  <div className="text-gray-300">
                    <p className="mb-4">Here are some resources I recommend:</p>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Salesforce Trailhead for continuous learning</li>
                      <li>LinkedIn Sales Navigator for prospecting</li>
                      <li>HubSpot Academy for sales techniques</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery Widget */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-gray-700/50">
              {/* Gallery Header */}
              <div className="flex items-center justify-between p-6">
                <div className="bg-black px-8 py-4 rounded-3xl shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)]">
                  <h2 className="text-xl font-semibold">Gallery</h2>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleAddImage}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700/80 hover:bg-gray-600/80 rounded-full transition-all text-sm font-medium shadow-[0_4px_15px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]"
                  >
                    <Plus size={18} />
                    ADD IMAGE
                  </button>
                  <button
                    onClick={handlePrevImage}
                    className="p-4 bg-gradient-to-b from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-full transition-all shadow-[0_4px_15px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="p-4 bg-gradient-to-b from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-full transition-all shadow-[0_4px_15px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Gallery Content */}
              <div className="px-6 pb-6">
                <div className="relative">
                  {/* Main Image Display */}
                  <div className="grid grid-cols-3 gap-4">
                    {images.slice(0, 3).map((img, idx) => (
                      <div
                        key={idx}
                        className="aspect-square rounded-3xl overflow-hidden shadow-lg transition-all hover:scale-105"
                      >
                        <img
                          src={img}
                          alt={`Gallery ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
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