'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Home() {
  const { t, language } = useLanguage()
  const isRussian = language === 'ru'
  
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071"
            alt="Luxury property"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className={`relative z-20 text-center text-white px-4 max-w-4xl mx-auto ${isRussian ? 'pt-16 md:pt-24' : ''}`}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-6 tracking-tight">
            {t.home.hero.headline}
          </h1>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 tracking-tight">
            {t.home.hero.subheadline}
          </h2>
          <p className="text-xl md:text-2xl mb-12 font-light tracking-wide">
            {t.home.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/services"
              className="btn-primary text-lg"
              tabIndex={0}
              aria-label="Explore our services"
            >
              {t.home.hero.cta1}
            </Link>
            <Link
              href="/contact"
              className="btn-secondary text-lg text-white border-white hover:bg-white hover:text-black"
              tabIndex={0}
              aria-label="Schedule a consultation"
            >
              {t.home.hero.cta2}
            </Link>
          </div>
        </div>
      </section>

      {/* About Velora Preview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">{t.home.about.title}</h2>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              {t.home.about.text1}
            </p>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              {t.home.about.text2}
            </p>
            <Link
              href="/about"
              className="text-black underline hover:text-gray-600 transition-colors text-lg"
              tabIndex={0}
              aria-label="Read more about Velora"
            >
              {t.home.about.link}
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services Overview */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center">{t.home.services.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-black mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif mb-4">{t.home.services.property.title}</h3>
              <p className="text-gray-600">{t.home.services.property.description}</p>
            </div>
            
            <div className="bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-black mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-serif mb-4">{t.home.services.design.title}</h3>
              <p className="text-gray-600">{t.home.services.design.description}</p>
            </div>
            
            <div className="bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-black mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif mb-4">{t.home.services.management.title}</h3>
              <p className="text-gray-600">{t.home.services.management.description}</p>
            </div>
            
            <div className="bg-white p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-black mb-6 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif mb-4">{t.home.services.support.title}</h3>
              <p className="text-gray-600">{t.home.services.support.description}</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="btn-primary"
              tabIndex={0}
              aria-label="View all services"
            >
              {t.home.services.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Why Velora Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-center">{t.home.why.title}</h2>
            <p className="text-2xl md:text-3xl font-light text-center mb-16 text-gray-700">
              {t.home.why.subtitle}
            </p>
            
            <div className="space-y-12">
              <div>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  {t.home.why.intro1}
                </p>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  {t.home.why.intro2}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-serif mb-4">{t.home.why.personalized.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t.home.why.personalized.text}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-serif mb-4">{t.home.why.expertise.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t.home.why.expertise.text}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-serif mb-4">{t.home.why.beyond.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t.home.why.beyond.text}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-serif mb-4">{t.home.why.access.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {t.home.why.access.text}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-2xl font-serif mb-4">{t.home.why.philosophy.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t.home.why.philosophy.text}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center">{t.home.destinations.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="relative h-96 group overflow-hidden">
              <Image
                src="/serbia.jpg"
                alt="Belgrade, Serbia"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-3xl font-serif mb-2">{t.destinations.serbia.name}</h3>
                <p className="text-gray-200">{t.home.destinations.serbia}</p>
              </div>
            </div>

            <div className="relative h-96 group overflow-hidden">
              <Image
                src="/montenegro.jpg"
                alt="Montenegro"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-3xl font-serif mb-2">{t.destinations.montenegro.name}</h3>
                <p className="text-gray-200">{t.home.destinations.montenegro}</p>
              </div>
            </div>

            <div className="relative h-96 group overflow-hidden">
              <Image
                src="/greece.webp"
                alt="Greece"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-3xl font-serif mb-2">{t.destinations.greece.name}</h3>
                <p className="text-gray-200">{t.home.destinations.greece}</p>
              </div>
            </div>

            <div className="relative h-96 group overflow-hidden">
              <Image
                src="/dubai.jpeg"
                alt="Dubai"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-3xl font-serif mb-2">{t.destinations.dubai.name}</h3>
                <p className="text-gray-200">{t.home.destinations.dubai}</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              href="/destinations"
              className="btn-primary"
              tabIndex={0}
              aria-label="Explore investment destinations"
            >
              {t.home.destinations.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">{t.home.cta.title}</h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            {t.home.cta.description}
          </p>
          <Link
            href="/contact"
            className="btn-secondary border-white text-white hover:bg-white hover:text-black"
            tabIndex={0}
            aria-label="Start your luxury journey"
          >
            {t.home.cta.button}
          </Link>
        </div>
      </section>
    </>
  )
}
