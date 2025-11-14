import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import '../styles/selectbox.css';

interface SelectboxOption {
  label: string;
  path: string;
}

export const StaticListEnhancer = () => {
  const [options, setOptions] = useState<SelectboxOption[]>([]);
  const location = useLocation();

  // Étape 1 & 2: Lire le DOM au montage et extraire les données
  useEffect(() => {
    const staticNavUl = document.querySelector('#static-nav-ul');
    if (!staticNavUl) return;

    const links = staticNavUl.querySelectorAll<HTMLAnchorElement>('li > a');
    const extractedOptions: SelectboxOption[] = [];

    links.forEach((link) => {
      const label = link.textContent?.trim() || '';
      const path = link.getAttribute('href') || '';
      if (label && path) {
        extractedOptions.push({ label, path });
      }
    });

    setOptions(extractedOptions);
  }, []);

  // Trouver l'option active basée sur l'URL courante
  const activeOption = options.find((opt) => opt.path === location.pathname);
  const selectedLabel = activeOption?.label || options[0]?.label || 'Select';

  if (options.length === 0) {
    return null;
  }

  return (
    <div className="selectbox-container">
      <Menu as="div" className="relative">
        {({ open }) => (
          <>
            <Menu.Button
              type="button"
              className="RN_nkDrPzfCWPYA3"
              aria-haspopup="true"
              aria-expanded={open}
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
                className={`RrJD2LVCk2x2R_bl kXqj_fhxrunjxGWv ${open ? 'rotated' : ''}`}
                aria-hidden="true"
              >
                <path fill="currentColor" d="m20 9.88-7.86 6-7.86-6V8l7.86 6L20 8z"></path>
              </svg>
            </Menu.Button>

            <Transition
              as={Fragment}
              enter="headless-transition-enter"
              enterFrom="headless-transition-enter-from"
              enterTo="headless-transition-enter-to"
              leave="headless-transition-leave"
              leaveFrom="headless-transition-leave-from"
              leaveTo="headless-transition-leave-to"
            >
              <Menu.Items className="dropdown-nav">
                <ul className="dropdown-list">
                  {options.map((option) => (
                    <Menu.Item key={option.path}>
                      {({ active }) => (
                        <li>
                          <Link
                            to={option.path}
                            className={`dropdown-link ${location.pathname === option.path ? 'active' : ''} ${active ? 'hover' : ''}`}
                          >
                            {option.label}
                          </Link>
                        </li>
                      )}
                    </Menu.Item>
                  ))}
                </ul>
              </Menu.Items>
            </Transition>
          </>
        )}
      </Menu>
    </div>
  );
};

