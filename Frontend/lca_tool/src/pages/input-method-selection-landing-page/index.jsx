import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, FileText, ArrowRight, Globe2 } from 'lucide-react';
import Header from '../../components/ui/Header';

const InputMethodSelectionLandingPage = () => {
  const navigate = useNavigate();

  const methodCards = [
    {
      id: 'csv-upload',
      title: 'CSV Upload',
      subtitle: 'Quick Data Import',
      description: 'Upload your CSV file to automatically populate LCA data fields with intelligent field mapping.',
      icon: Upload,
      route: '/csv-upload-interface',
      available: true,
      features: ['Drag & drop upload', 'Automatic field mapping', 'Data validation', 'Preview before import']
    },
    {
      id: 'manual-entry',
      title: 'Manual Entry',
      subtitle: 'Step-by-Step Input',
      description: 'Enter your LCA data through our guided multi-step wizard with comprehensive validation.',
      icon: FileText,
      route: '/manual-entry-wizard',
      available: true,
      features: ['5-step wizard', 'Progress tracking', 'Field validation', 'Save & resume']
    }
  ];

  const handleMethodSelect = (method) => {
    if (method?.available && method?.route !== '#') {
      navigate(method?.route);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
    hover: { 
      scale: 1.02,
      y: -5,
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-6 py-12">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <Globe2 size={40} color="white" strokeWidth={2} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              LCA Tool
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Choose your preferred method to input Life Cycle Assessment data. 
              Our platform supports multiple input methods to fit your workflow.
            </p>
            <div className="flex items-center justify-center gap-2 text-white/70 text-sm">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span>Select an input method below to get started</span>
            </div>
          </motion.div>

          {/* Method Cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {methodCards?.map((method, index) => {
              const IconComponent = method?.icon;
              return (
                <motion.div
                  key={method?.id}
                  variants={cardVariants}
                  whileHover={method?.available ? "hover" : undefined}
                  className={`relative group ${
                    method?.available 
                      ? 'cursor-pointer' :'cursor-not-allowed opacity-75'
                  }`}
                  onClick={() => handleMethodSelect(method)}
                >
                  {/* Glassmorphism Card */}
                  <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 h-full transition-smooth">
                    {/* Status Badge */}
                    {!method?.available && (
                      <div className="absolute top-4 right-4 bg-amber-500/90 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Coming Soon
                      </div>
                    )}

                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-smooth ${
                      method?.available 
                        ? 'bg-white/20 text-white group-hover:bg-white/30' :'bg-white/10 text-white/60'
                    }`}>
                      <IconComponent size={32} />
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {method?.title}
                        </h3>
                        <p className={`font-medium mb-3 ${
                          method?.available ? 'text-emerald-300' : 'text-amber-300'
                        }`}>
                          {method?.subtitle}
                        </p>
                        <p className="text-white/80 text-sm leading-relaxed">
                          {method?.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="space-y-2">
                        <h4 className="text-white/90 text-sm font-medium">Key Features:</h4>
                        <ul className="space-y-1">
                          {method?.features?.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-white/70 text-xs">
                              <div className="w-1.5 h-1.5 bg-white/50 rounded-full mr-2"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      {method?.available && (
                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                          <span className="text-white/80 text-sm font-medium">
                            Get Started
                          </span>
                          <div className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-full group-hover:bg-white/30 transition-smooth">
                            <ArrowRight size={16} className="text-white" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Hover Effect Overlay */}
                    {method?.available && (
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default InputMethodSelectionLandingPage;