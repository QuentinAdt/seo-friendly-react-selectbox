import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/selectbox.css';

interface SelectboxOption {
  label: string;
  path: string;
}

interface SelectboxProps {
  options: SelectboxOption[];
  defaultLabel?: string;
}

export const Selectbox = ({ options, defaultLabel = 'Select' }: SelectboxProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState(defaultLabel);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Update selected label based on current location
  useEffect(() => {
    const currentOption = options.find(opt => opt.path === location.pathname);
    if (currentOption) {
      setSelectedLabel(currentOption.label);
    } else {
      setSelectedLabel(defaultLabel);
    }
  }, [location.pathname, options, defaultLabel]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      buttonRef.current?.focus();
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="selectbox-container">
      <button
        ref={buttonRef}
        type="button"
        className="RN_nkDrPzfCWPYA3"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
      >
        <p className="_StbYcJ5SBjzfcRG k0ZkhmIQgGYx5vaf tR95hrncZ4rHVEKd b_INcEN3P5FLbVso Tac1ywQiCnfswRLx">
          {selectedLabel}
        </p>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          focusable="false"
          className={`RrJD2LVCk2x2R_bl kXqj_fhxrunjxGWv ${isOpen ? 'rotated' : ''}`}
          aria-hidden="true"
        >
          <path fill="currentColor" d="m20 9.88-7.86 6-7.86-6V8l7.86 6L20 8z"></path>
        </svg>
      </button>
      {/* SEO: Links are always present in HTML source, accessible to crawlers */}
      <nav
        ref={dropdownRef}
        className={`dropdown-nav ${isOpen ? 'open' : ''}`}
        aria-label="Navigation menu"
      >
        <ul className="dropdown-list">
          {options.map((option) => (
            <li key={option.path}>
              <a
                href={option.path}
                onClick={(e) => handleLinkClick(e, option.path)}
                className={location.pathname === option.path ? 'active' : ''}
              >
                {option.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

