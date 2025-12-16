'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Destinations() {
  const { t } = useLanguage()

  const destinations = [
    {
      name: t.destinations.serbia.name,
      description: t.destinations.serbia.description,
      details: t.destinations.serbia.details,
      image: '/serbia.jpg',
    },
    {
      name: t.destinations.montenegro.name,
      description: t.destinations.montenegro.description,
      details: t.destinations.montenegro.details,
      image: '/montenegro.jpg',
    },
    {
      name: t.destinations.greece.name,
      description: t.destinations.greece.description,
      details: t.destinations.greece.details,
      image: '/greece.webp',
    },
    {
      name: t.destinations.dubai.name,
      description: t.destinations.dubai.description,
      details: t.destinations.dubai.details,
      image: '/dubai.jpeg',
    },
  ]

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-center">
            {t.destinations.header}
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
            {t.destinations.subtitle}
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-24">
            {destinations.map((destination, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-96 w-full rounded-lg overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <h2 className="text-4xl md:text-5xl font-serif mb-4">{destination.name}</h2>
                  <p className="text-xl text-gray-600 mb-6">{destination.description}</p>
                  <ul className="space-y-3 mb-8">
                    {destination.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-black mr-3 mt-1">✓</span>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="btn-primary inline-block"
                    tabIndex={0}
                    aria-label={`Explore opportunities in ${destination.name}`}
                  >
                    {t.destinations.explore}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            {t.destinations.cta.title}
          </h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            {t.destinations.cta.description}
          </p>
          <Link
            href="/contact"
            className="btn-secondary border-white text-white hover:bg-white hover:text-black"
            tabIndex={0}
            aria-label="Contact us to explore destination opportunities"
          >
            {t.destinations.cta.button}
          </Link>
        </div>
      </section>
    </div>
  )
}
