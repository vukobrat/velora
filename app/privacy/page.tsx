export default function Privacy() {
  return (
    <div className="pt-20">
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif mb-8">Privacy Policy</h1>
            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <p className="text-lg">
                <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
              </p>
              
              <p>
                Velora Properties ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
              </p>

              <h2 className="text-2xl font-serif mt-8 mb-4">Information We Collect</h2>
              <p>
                We collect information that you provide directly to us, such as when you fill out a contact form, request a consultation, or communicate with us. This may include your name, email address, phone number, and any other information you choose to provide.
              </p>

              <h2 className="text-2xl font-serif mt-8 mb-4">How We Use Your Information</h2>
              <p>
                We use the information we collect to respond to your inquiries, provide our services, improve our website, and communicate with you about our services and properties.
              </p>

              <h2 className="text-2xl font-serif mt-8 mb-4">Disclosure of Information</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business.
              </p>

              <h2 className="text-2xl font-serif mt-8 mb-4">Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.
              </p>

              <h2 className="text-2xl font-serif mt-8 mb-4">Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at info@veloraproperties.com.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
