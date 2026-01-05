import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cities, getCityBySlug, getAllCitySlugs, services, getCitiesByRegion, regionDentalData, treatmentDemographics } from '@/data/cities'
import QuoteForm from '@/components/QuoteForm'

interface PageProps {
  params: { city: string }
}

export async function generateStaticParams() {
  return getAllCitySlugs().map((city) => ({ city }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const city = getCityBySlug(params.city)
  if (!city) return { title: 'City Not Found' }

  return {
    title: `Invisalign ${city.name} | Clear Aligners & Prices From £1,500`,
    description: `Get Invisalign in ${city.name} from £1,500. Compare prices from certified providers in ${city.region}. Free consultation, 0% finance available. Transform your smile today.`,
    keywords: [
      `Invisalign ${city.name}`, `clear aligners ${city.name}`, `invisible braces ${city.name}`,
      `teeth straightening ${city.name}`, `Invisalign cost ${city.name}`, `${city.name} orthodontist`,
      `clear braces ${city.name}`, `${city.name} Invisalign provider`,
    ],
  }
}

export default function CityPage({ params }: PageProps) {
  const city = getCityBySlug(params.city)
  if (!city) notFound()

  const nearbyCities = getCitiesByRegion(city.region).filter(c => c.slug !== city.slug).slice(0, 8)
  const dentalData = regionDentalData[city.region] || "Various certified Invisalign providers serving the local community"
  const demographics = treatmentDemographics[city.region] || "adults and professionals seeking a confident smile"

  return (
    <>
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-400/10 to-transparent" />
        
        <div className="container-main relative py-16 md:py-20">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-violet-200 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/locations" className="hover:text-white transition-colors">Locations</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-white font-medium">{city.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <svg className="w-4 h-4 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="text-white/90 text-sm font-medium">{city.region} • Certified Invisalign Providers</span>
              </div>

              <h1 className="heading-1 text-white mb-6">
                Invisalign in{' '}
                <span className="text-teal-400">{city.name}</span>
              </h1>

              <p className="text-xl text-violet-100 mb-8 leading-relaxed">
                Transform your smile with Invisalign in {city.name}. Get a free consultation from certified providers 
                in {city.name} and the {city.region} area. Compare prices from up to 3 dentists and find the best 
                Invisalign treatment for your needs with 0% finance options available.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { value: 'From £1,500', label: 'Starting Price' },
                  { value: '0%', label: 'Finance Available' },
                  { value: '6-18', label: 'Months Treatment' },
                  { value: 'Free', label: 'Consultation' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-violet-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {['Certified Providers', 'Free 3D Scan', 'Payment Plans'].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-2 bg-teal-500/20 text-teal-300 px-3 py-1.5 rounded-full text-sm font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <QuoteForm variant="hero" cityName={city.name} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section - Rich SEO Content */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            <div className="prose-content text-lg">
              <h2 className="heading-2 text-slate-900 mb-6">
                Why Choose Invisalign Treatment in {city.name}?
              </h2>
              
              <p>
                Invisalign has revolutionised teeth straightening for adults and teenagers across {city.name}, offering 
                a virtually invisible alternative to traditional metal braces. {dentalData}. Whether you&apos;re dealing with 
                crooked teeth, gaps, overcrowding, or bite issues, Invisalign&apos;s clear aligners can help you achieve 
                the smile you&apos;ve always wanted without the discomfort and visibility of conventional braces.
              </p>

              <p>
                The popularity of Invisalign in {city.name} continues to grow among {demographics}. Unlike traditional 
                braces that use metal brackets and wires, Invisalign uses a series of custom-made clear plastic aligners 
                that fit snugly over your teeth. These aligners are virtually invisible, removable for eating and 
                brushing, and typically more comfortable than metal alternatives. For busy {city.name} residents, the 
                convenience of fewer dental visits and the discretion of clear aligners makes Invisalign the preferred 
                choice for orthodontic treatment.
              </p>

              <h2 className="heading-2 text-slate-900 mt-12 mb-6">
                Invisalign Cost in {city.name}: What to Expect
              </h2>

              <p>
                Invisalign treatment in {city.name} typically costs between £1,500 and £5,500, depending on the 
                complexity of your case and the type of treatment required. For minor corrections, Invisalign Express 
                or i7 treatments start from around £1,500-£2,500. Moderate cases requiring Invisalign Lite usually 
                range from £2,500-£3,500, while comprehensive Invisalign Full treatment for more complex alignment 
                issues typically costs £3,500-£5,500 or more.
              </p>

              <p>
                Many {city.name} dental practices offer flexible payment options to make Invisalign more accessible. 
                0% interest finance plans are commonly available, allowing you to spread the cost over 12-24 months 
                with manageable monthly payments. Some providers also offer payment plans where you pay as you go 
                throughout your treatment. When comparing quotes, ensure you understand exactly what&apos;s included—most 
                comprehensive packages cover the initial consultation, 3D scanning, all aligner sets, progress 
                appointments, and retainers for maintaining your results.
              </p>

              <h2 className="heading-2 text-slate-900 mt-12 mb-6">
                How Invisalign Works: Your {city.name} Treatment Journey
              </h2>

              <p>
                Your Invisalign journey in {city.name} begins with a free consultation where your dentist or 
                orthodontist assesses your teeth and discusses your smile goals. Using advanced 3D scanning technology, 
                they create a precise digital model of your mouth and design a customised treatment plan. This includes 
                a virtual preview of how your teeth will move throughout treatment and what your final smile will look 
                like—a powerful motivator for many patients.
              </p>

              <p>
                Once you approve your treatment plan, your custom aligners are manufactured and you&apos;ll receive your 
                first sets. Each aligner is worn for about 1-2 weeks before moving to the next in the series, with each 
                set making small adjustments to gradually move your teeth into position. You&apos;ll visit your {city.name} 
                provider every 6-8 weeks to monitor progress and collect your next aligners. Most patients achieve their 
                desired results within 6-18 months, though treatment time varies based on individual complexity.
              </p>

              <h2 className="heading-2 text-slate-900 mt-12 mb-6">
                Finding the Best Invisalign Provider in {city.name}
              </h2>

              <p>
                Choosing the right Invisalign provider in {city.name} is crucial for achieving optimal results. Look 
                for dentists or orthodontists who are certified Invisalign providers with significant experience—Diamond 
                and Platinum providers have treated hundreds or thousands of patients and have demonstrated expertise 
                with the system. Read patient reviews, ask to see before-and-after photos of similar cases, and ensure 
                you feel comfortable with your chosen provider.
              </p>

              <p>
                Our network connects you with certified Invisalign providers across {city.name} and the wider {city.region} 
                area. All our partner practices offer free consultations, transparent pricing, and flexible payment 
                options. By comparing quotes from multiple providers, you can find the best combination of expertise, 
                service, and value for your Invisalign treatment. Most importantly, you&apos;ll be working with professionals 
                who genuinely want to help you achieve the smile you deserve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-slate-50">
        <div className="container-main">
          <h2 className="heading-2 text-slate-900 mb-4 text-center">
            Clear Aligner Treatments in {city.name}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto text-center mb-12">
            Our {city.name} providers offer a complete range of Invisalign and clear aligner solutions.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const colors = ['from-violet-500 to-violet-600', 'from-teal-500 to-teal-600', 'from-slate-600 to-slate-700', 'from-violet-600 to-violet-700', 'from-teal-600 to-teal-700', 'from-violet-400 to-violet-500']
              return (
                <div key={service.slug} className="card p-6 group hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 bg-gradient-to-br ${colors[index % colors.length]} rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <span className="text-2xl">😁</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-violet-600 transition-colors">
                    {service.title} {city.name}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Professional {service.keyword.toLowerCase()} from certified providers in {city.name} and throughout {city.region}.
                  </p>
                  <Link href={`/services/${service.slug}`} className="text-violet-600 font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-2 text-slate-900 mb-6">
                Invisalign Prices in {city.name}
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Get transparent Invisalign pricing from certified {city.name} providers. All quotes include your 
                consultation, treatment planning, aligners, and retainers.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: '👁️', title: 'Virtually Invisible', desc: 'Clear aligners that nobody will notice' },
                  { icon: '🍽️', title: 'Removable', desc: 'Take them out to eat, drink, and brush' },
                  { icon: '😊', title: 'Comfortable', desc: 'Smooth plastic with no metal wires' },
                  { icon: '📱', title: 'Predictable Results', desc: 'See your new smile before treatment starts' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-600 to-violet-700 rounded-3xl p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Invisalign Prices in {city.name}</h3>
              <div className="space-y-4">
                {[
                  { type: 'Invisalign Express/i7', price: '£1,500 - £2,500', desc: 'Minor corrections' },
                  { type: 'Invisalign Lite', price: '£2,500 - £3,500', desc: 'Moderate cases' },
                  { type: 'Invisalign Full', price: '£3,500 - £5,500', desc: 'Comprehensive' },
                  { type: 'Invisalign Teen', price: '£3,000 - £4,500', desc: 'For teenagers' },
                ].map((item) => (
                  <div key={item.type} className="flex justify-between items-center py-3 border-b border-white/20 last:border-0">
                    <div>
                      <span className="text-white font-medium">{item.type}</span>
                      <p className="text-violet-200 text-sm">{item.desc}</p>
                    </div>
                    <span className="font-bold text-lg">{item.price}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-violet-200 mt-6">*0% finance available. Prices include consultation, aligners & retainers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-slate-50">
        <div className="container-main">
          <h2 className="heading-2 text-slate-900 mb-4 text-center">
            Invisalign FAQs for {city.name} Patients
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto text-center mb-12">
            Common questions from {city.name} residents about Invisalign treatment
          </p>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: `How much does Invisalign cost in ${city.name}?`,
                a: `Invisalign treatment in ${city.name} typically ranges from £1,500 to £5,500 depending on complexity. Express treatments for minor issues start from £1,500, while comprehensive Invisalign Full costs £3,500-£5,500. Many providers offer 0% finance options.`
              },
              {
                q: `How long does Invisalign treatment take in ${city.name}?`,
                a: `Most Invisalign treatments in ${city.name} take between 6 and 18 months, depending on the complexity of your case. Minor corrections with Invisalign Express can be completed in as little as 3-6 months, while more complex cases may take up to 24 months.`
              },
              {
                q: `Can I get Invisalign on the NHS in ${city.name}?`,
                a: `Unfortunately, Invisalign is not available on the NHS for cosmetic purposes. NHS orthodontic treatment is typically reserved for children with severe dental issues. Adults seeking Invisalign in ${city.name} will need to access private dental care, though flexible payment plans make treatment accessible.`
              },
              {
                q: `How do I find the best Invisalign dentist in ${city.name}?`,
                a: `Look for certified Invisalign providers in ${city.name} with Diamond or Platinum status, indicating extensive experience. Read patient reviews, ask for before-and-after photos, and book free consultations with multiple providers to compare expertise and pricing.`
              },
            ].map((faq, i) => (
              <div key={i} className="card p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3">{faq.q}</h3>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Locations */}
      {nearbyCities.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-main">
            <h2 className="heading-3 text-slate-900 mb-6">Invisalign Providers Near {city.name}</h2>
            <p className="text-slate-600 mb-8">We also cover these nearby {city.region} locations:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {nearbyCities.map((nearbyCity) => (
                <Link
                  key={nearbyCity.slug}
                  href={`/locations/${nearbyCity.slug}`}
                  className="bg-slate-50 hover:bg-violet-50 px-4 py-3 rounded-xl text-center text-slate-700 hover:text-violet-600 font-medium transition-all border border-slate-100 hover:border-violet-200"
                >
                  {nearbyCity.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="section-padding hero-gradient">
        <div className="container-main text-center">
          <h2 className="heading-2 text-white mb-4">
            Ready to Start Your Smile Journey in {city.name}?
          </h2>
          <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
            Join thousands of {city.name} residents who have transformed their smiles with Invisalign clear aligners.
          </p>
          <Link href="/quote" className="btn-accent text-lg">
            Get Your Free Consultation
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
