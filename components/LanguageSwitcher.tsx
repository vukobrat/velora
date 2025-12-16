'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage()

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value as 'en' | 'ru' | 'sr')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLSelectElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.currentTarget.focus()
    }
  }

  return (
    <div className="relative">
      <select
        value={language}
        onChange={handleLanguageChange}
        onKeyDown={handleKeyDown}
        className="appearance-none bg-transparent border border-gray-300 px-4 py-2 pr-8 text-sm font-medium text-black hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent cursor-pointer transition-colors"
        aria-label="Select language"
        tabIndex={0}
      >
        <option value="en">EN</option>
        <option value="ru">RU</option>
        <option value="sr">SR</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  )
}

export default LanguageSwitcher

