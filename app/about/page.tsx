'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-center">
            {t.about.header}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
                {t.about.text1}
              </p>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                {t.about.text2}
              </p>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
                {t.about.text3}
              </p>

              <div className="border-l-4 border-black pl-6 py-4 my-12">
                <p className="text-2xl md:text-3xl font-serif italic text-gray-800">
                  "{t.about.mission}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center">{t.about.values.title}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-2xl font-serif mb-4">{t.about.values.discretion.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t.about.values.discretion.text}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif mb-4">{t.about.values.excellence.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t.about.values.excellence.text}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-serif mb-4">{t.about.values.personalization.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {t.about.values.personalization.text}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
