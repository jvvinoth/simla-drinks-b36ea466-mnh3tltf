import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { siteContent } from '@/lib/siteContent';

export default function Home() {
  const { business, hero, products, about, services, gallery, contact, footer } = siteContent;

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={hero.image}
            alt={business.name}
            fill
            className="object-cover brightness-75"
            priority
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-['var(--font-playfair)'] text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
            {hero.title}
          </h1>
          <p className="text-2xl md:text-3xl mb-4 drop-shadow-md font-light">
            {hero.subtitle}
          </p>
          <p className="text-lg md:text-xl mb-8 drop-shadow-md max-w-2xl mx-auto">
            {hero.description}
          </p>
          <Button 
            size="lg" 
            className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6 shadow-xl"
            asChild
          >
            <a href={hero.ctaLink}>{hero.ctaText}</a>
          </Button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['var(--font-playfair)'] text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {products.title}
            </h2>
            <p className="text-xl text-gray-600">{products.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.items.map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-64 w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-2xl font-['var(--font-playfair)']">
                      {product.name}
                    </CardTitle>
                    <Badge variant="secondary" className="text-lg font-bold">
                      {product.price}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <span className="mr-2 text-orange-500">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-['var(--font-playfair)'] text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {about.title}
            </h2>
            <p className="text-xl text-gray-600">{about.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                {about.story}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {about.mission}
              </p>
              <div className="space-y-3">
                {about.values.map((value, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-orange-500 mr-3 text-xl">●</span>
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={about.image}
                alt="Our Story"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['var(--font-playfair)'] text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {services.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.items.map((service, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow">
                <div className="text-6xl mb-4">{service.icon}</div>
                <CardHeader>
                  <CardTitle className="text-2xl font-['var(--font-playfair)'] mb-3">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['var(--font-playfair)'] text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {gallery.title}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.images.map((image, index) => (
              <div 
                key={index} 
                className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section id="location" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-['var(--font-playfair)'] text-4xl font-bold text-gray-900 mb-6">
                Visit Us
              </h2>
              <div className="space-y-4 text-lg">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
                  <p className="text-gray-600">{business.location}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
                  <p className="text-gray-600">Phone: {business.phone}</p>
                  <p className="text-gray-600">Email: {business.email}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Hours</h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Monday - Saturday: 8:00 AM - 8:00 PM</p>
                    <p>Sunday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31446.089847844624!2d79.44963!3d10.32985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c73973c6eacd%3A0x5a1b8f44a4e93a7f!2sMannargudi%2C%20Tamil%20Nadu%20614001!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-orange-500 to-amber-600 text-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-['var(--font-playfair)'] text-4xl md:text-5xl font-bold mb-4">
              {contact.title}
            </h2>
            <p className="text-xl mb-2">{contact.subtitle}</p>
            <p className="text-lg opacity-90">{contact.description}</p>
          </div>

          <Card className="p-8">
            <form 
              action={`mailto:${business.email}`} 
              method="POST" 
              encType="text/plain"
              className="space-y-6"
            >
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder={contact.form.namePlaceholder}
                  required
                  className="w-full"
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder={contact.form.emailPlaceholder}
                  required
                  className="w-full"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder={contact.form.phonePlaceholder}
                  required
                  className="w-full"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder={contact.form.messagePlaceholder}
                  required
                  rows={5}
                  className="w-full"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg"
              >
                {contact.form.submitText}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-['var(--font-playfair)'] text-2xl font-bold mb-4">
                {business.name}
              </h3>
              <p className="text-gray-400">{footer.tagline}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="text-gray-400 space-y-2">
                <p>{business.location}</p>
                <p>{business.phone}</p>
                <p>{business.email}</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#products" className="block text-gray-400 hover:text-white transition">
                  Our Sodas
                </a>
                <a href="#about" className="block text-gray-400 hover:text-white transition">
                  Our Story
                </a>
                <a href="#services" className="block text-gray-400 hover:text-white transition">
                  Services
                </a>
                <a href="#contact" className="block text-gray-400 hover:text-white transition">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
