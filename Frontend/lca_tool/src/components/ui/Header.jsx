import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import { Globe2 } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      name: 'CSV Upload',
      path: '/csv-upload-interface',
      icon: 'Upload',
      description: 'Import data from CSV files'
    },
    {
      name: 'Manual Entry',
      path: '/manual-entry-wizard',
      icon: 'Edit3',
      description: 'Enter data manually through guided forms'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border card-shadow">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-smooth">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg gradient-bg">
            <Globe2 size={24} color="white" strokeWidth={2} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-semibold text-foreground">LCA Tool</span>
            <span className="text-xs text-muted-foreground -mt-1">Environmental Assessment</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-smooth hover:bg-muted ${
                isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:text-primary'
              }`}
            >
              <Icon name={item?.icon} size={18} strokeWidth={2} />
              <span className="font-medium">{item?.name}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-3">
          <Button variant="ghost" iconName="HelpCircle" iconPosition="left" size="sm">
            Help
          </Button>
          <Button variant="outline" iconName="Settings" iconPosition="left" size="sm">
            Settings
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleMobileMenu}
          iconName={isMobileMenuOpen ? "X" : "Menu"}
        />
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border animate-fade-in">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-smooth ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={20} strokeWidth={2} />
                <div className="flex flex-col">
                  <span className="font-medium">{item?.name}</span>
                  <span className="text-sm opacity-75">{item?.description}</span>
                </div>
              </Link>
            ))}
            
            {/* Mobile Actions */}
            <div className="pt-4 mt-4 border-t border-border space-y-2">
              <Button 
                variant="ghost" 
                fullWidth 
                iconName="HelpCircle" 
                iconPosition="left"
                className="justify-start"
              >
                Help & Support
              </Button>
              <Button 
                variant="ghost" 
                fullWidth 
                iconName="Settings" 
                iconPosition="left"
                className="justify-start"
              >
                Settings
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;