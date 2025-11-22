'use client';

import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' }
  ];

  return (
    <Menu as="div" className="relative inline-block text-left">
      <Menu.Button className="inline-flex justify-center items-center px-3 py-2 bg-gray-100 rounded-md">
        {i18n.language ?? 'en'}
        <ChevronDownIcon className="ml-2 h-4 w-4" />
      </Menu.Button>

      <Menu.Items className="absolute right-0 mt-2 bg-white shadow-md rounded-md divide-y">
        {languages.map(lang => (
          <Menu.Item key={lang.code}>
            {({ active }) => (
              <button
                className={`w-full text-left px-4 py-2 ${active ? 'bg-gray-100' : ''}`}
                onClick={() => i18n.changeLanguage(lang.code)}
              >
                {lang.label}
              </button>
            )}
          </Menu.Item>
        ))}
      </Menu.Items>
    </Menu>
  );
}