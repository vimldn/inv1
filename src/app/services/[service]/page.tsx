import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { services, cities } from '@/data/cities'
import QuoteForm from '@/components/QuoteForm'

interface PageProps {
  params: { service: string }
}

const serviceContent: Record<string, {
  heroTitle: string
  heroSubtitle: string
  benefits: { icon: string; title: string; desc: string }[]
  mainContent: { h2: string; paragraphs: string[] }[]
  priceRange: string
}> = {
  'invisalign': {
    heroTitle: 'Invisalign Treatment',
    heroSubtitle: 'The world\'s most advanced clear aligner system. Transform your smile with virtually invisible braces from certified UK providers.',
    benefits: [
      { icon: '👁️', title: 'Virtually Invisible', desc: 'Clear aligners nobody will notice' },
      { icon: '🍴', title: 'Fully Removable', desc: 'Eat and drink whatever you like' },
      { icon: '😊', title: 'Comfortable Fit', desc: 'Smooth plastic, no metal irritation' },
      { icon: '📱', title: 'Predictable Results', desc: 'See your new smile before starting' },
    ],
    mainContent: [
      {
        h2: 'What Makes Invisalign the Leading Choice?',
        paragraphs: [
          'Invisalign has treated over 14 million patients worldwide since its introduction in 1999, making it the most trusted and clinically proven clear aligner system available. Unlike generic clear aligners, Invisalign uses patented SmartTrack material and SmartForce features that are designed to move teeth more predictably and comfortably. This advanced technology, combined with the expertise of certified Invisalign providers, delivers results that other aligner brands simply cannot match.',
          'The Invisalign system uses 3D computer imaging technology to create a complete treatment plan from the initial position of your teeth to the final desired position. Each aligner is precisely calculated to apply the right amount of force in the right direction at the right time. This scientific approach means shorter treatment times, fewer refinements needed, and more predictable outcomes compared to traditional braces or other clear aligner alternatives.',
        ]
      },
      {
        h2: 'The Invisalign Treatment Process',
        paragraphs: [
          'Your Invisalign journey begins with a consultation at a certified provider where your teeth are scanned using state-of-the-art iTero digital scanning technology. This creates an incredibly accurate 3D model of your teeth without the need for messy traditional impressions. Your dentist then creates a customised ClinCheck treatment plan that shows exactly how your teeth will move throughout treatment and what your final smile will look like.',
          'Once you approve your treatment plan, your custom aligners are manufactured at Invisalign\'s facility using their proprietary SmartTrack material. You\'ll wear each set of aligners for 1-2 weeks, removing them only to eat, drink, brush, and floss. Every 6-8 weeks, you\'ll visit your provider to check progress and collect your next sets of aligners. Most treatments are completed in 12-18 months, though simpler cases can be finished in as little as 6 months.',
        ]
      },
      {
        h2: 'Invisalign vs Traditional Braces',
        paragraphs: [
          'The choice between Invisalign and traditional braces often comes down to lifestyle and priorities. Invisalign aligners are virtually invisible, making them ideal for adults and professionals who want to straighten their teeth discreetly. The removability factor is equally important—you can take aligners out for important meetings, special occasions, or simply to enjoy your favourite foods without restriction.',
          'From a comfort perspective, Invisalign\'s smooth plastic aligners eliminate the irritation caused by metal brackets and wires. There are no emergency appointments for broken brackets, no tightening sessions, and typically fewer overall dental visits required. While traditional braces may still be recommended for certain complex cases, Invisalign can now treat approximately 90% of orthodontic cases with comparable or better results than braces.',
        ]
      }
    ],
    priceRange: '£1,500 - £5,500',
  },
  'clear-aligners': {
    heroTitle: 'Clear Aligners',
    heroSubtitle: 'Invisible braces for a confident smile. Compare clear aligner options from trusted UK dental practices.',
    benefits: [
      { icon: '✨', title: 'Crystal Clear', desc: 'Transparent aligners for discretion' },
      { icon: '🔄', title: 'Flexible Treatment', desc: 'Multiple brands and options' },
      { icon: '💰', title: 'Various Price Points', desc: 'Options for every budget' },
      { icon: '🏆', title: 'Proven Results', desc: 'Millions of successful treatments' },
    ],
    mainContent: [
      {
        h2: 'Understanding Clear Aligners',
        paragraphs: [
          'Clear aligners have revolutionised orthodontic treatment, offering a discreet and comfortable alternative to traditional metal braces. These custom-made, transparent plastic trays fit snugly over your teeth and gradually shift them into the desired position. The technology has advanced significantly since Invisalign pioneered the concept, with various brands now offering effective clear aligner solutions at different price points.',
          'Modern clear aligners use sophisticated 3D scanning and computer modelling to create a precise treatment plan tailored to your unique dental structure. Each set of aligners is designed to make specific, controlled movements, with patients typically switching to a new set every one to two weeks. This gradual approach ensures comfortable, predictable results while maintaining the aesthetics that make clear aligners so popular.',
        ]
      },
      {
        h2: 'Choosing the Right Clear Aligner Brand',
        paragraphs: [
          'The UK market offers several clear aligner options, from premium Invisalign to more affordable alternatives. Invisalign remains the gold standard, with the most clinical research and widest range of treatable conditions. Brands like ClearCorrect, Spark Aligners, and SmileDirectClub offer alternatives at various price points, though treatment complexity and provider supervision vary significantly between options.',
          'When choosing clear aligners, consider more than just price. In-office treatments supervised by qualified dentists or orthodontists typically offer better outcomes for moderate to complex cases. The expertise of your provider, quality of the aligner material, and level of ongoing support all impact your results. Free consultations allow you to compare options and find the right balance of quality, service, and value for your specific needs.',
        ]
      },
      {
        h2: 'What Clear Aligners Can Treat',
        paragraphs: [
          'Clear aligners effectively treat a wide range of orthodontic issues. Common conditions include crowded teeth where there isn\'t enough space for all teeth to fit normally, gaps and spacing issues between teeth, and various types of bite problems including overbites, underbites, and crossbites. Clear aligners can also address teeth that have shifted after previous orthodontic treatment.',
          'While clear aligners can treat approximately 90% of cases, some complex situations may still require traditional braces or combination treatments. Severe bite problems, significant rotations, or cases requiring tooth extraction typically need more intensive intervention. A thorough consultation with a qualified provider will determine whether clear aligners are suitable for your specific case and which brand offers the best solution.',
        ]
      }
    ],
    priceRange: '£1,200 - £5,500',
  },
  'teeth-straightening': {
    heroTitle: 'Teeth Straightening',
    heroSubtitle: 'Modern solutions for a perfectly aligned smile. Discover your options for straightening teeth without traditional braces.',
    benefits: [
      { icon: '🦷', title: 'Multiple Options', desc: 'From aligners to lingual braces' },
      { icon: '👨‍⚕️', title: 'Expert Guidance', desc: 'Qualified orthodontic advice' },
      { icon: '⏱️', title: 'Faster Results', desc: 'Modern technology speeds treatment' },
      { icon: '💪', title: 'Long-lasting', desc: 'Permanent smile transformation' },
    ],
    mainContent: [
      {
        h2: 'Modern Teeth Straightening Options',
        paragraphs: [
          'Today\'s teeth straightening options go far beyond the metal braces of previous generations. Clear aligners like Invisalign have transformed the landscape, but they\'re not the only modern solution available. Lingual braces that attach to the back of teeth, ceramic braces that blend with your tooth colour, and accelerated orthodontic treatments all offer different advantages depending on your specific needs and preferences.',
          'The best teeth straightening method for you depends on several factors: the severity of your misalignment, your lifestyle requirements, aesthetic preferences, and budget. A qualified orthodontist or dentist can assess your teeth and recommend the most effective treatment approach. Many patients are surprised to learn that multiple options can achieve similar results, giving them flexibility in how they approach treatment.',
        ]
      },
      {
        h2: 'Benefits of Straight Teeth',
        paragraphs: [
          'While many people seek teeth straightening for cosmetic reasons, the benefits extend far beyond appearance. Properly aligned teeth are easier to clean, reducing the risk of cavities, gum disease, and bad breath. Correct bite alignment prevents excessive wear on certain teeth and reduces the risk of jaw problems, headaches, and TMJ disorders that can result from misaligned bites.',
          'The confidence boost from straight teeth shouldn\'t be underestimated either. Research consistently shows that people with attractive smiles are perceived more positively in social and professional settings. Many patients report feeling more confident in job interviews, social situations, and photographs after completing teeth straightening treatment. This psychological benefit often proves just as valuable as the physical improvements.',
        ]
      },
      {
        h2: 'What to Expect During Treatment',
        paragraphs: [
          'Regardless of which teeth straightening method you choose, treatment typically begins with a comprehensive consultation. Your provider will examine your teeth, take X-rays or digital scans, and discuss your goals. They\'ll then recommend a treatment plan and explain the expected timeline, costs, and what you\'ll need to do throughout the process.',
          'Most teeth straightening treatments take between 6 months and 2 years, depending on the severity of misalignment and chosen method. Regular appointments—typically every 4-8 weeks—allow your provider to monitor progress and make adjustments. After treatment, you\'ll need to wear retainers to maintain your results. Most providers include retainers in their treatment packages, and wearing them as directed ensures your beautiful new smile lasts a lifetime.',
        ]
      }
    ],
    priceRange: '£1,500 - £6,000',
  },
  'invisible-braces': {
    heroTitle: 'Invisible Braces',
    heroSubtitle: 'Straighten your teeth without anyone knowing. Discover discreet orthodontic solutions for adults and teens.',
    benefits: [
      { icon: '🔍', title: 'Truly Discreet', desc: 'Nobody needs to know you\'re wearing them' },
      { icon: '👔', title: 'Professional Friendly', desc: 'Perfect for work environments' },
      { icon: '📸', title: 'Photo Ready', desc: 'Smile confidently throughout treatment' },
      { icon: '🎯', title: 'Effective Results', desc: 'Same outcomes as visible braces' },
    ],
    mainContent: [
      {
        h2: 'What Are Invisible Braces?',
        paragraphs: [
          'Invisible braces is a broad term covering several orthodontic treatments designed to straighten teeth discreetly. The most popular option is clear aligners like Invisalign, which use transparent plastic trays to gradually move teeth. However, invisible braces also include lingual braces—traditional bracket-and-wire systems attached to the back of your teeth where they\'re completely hidden from view.',
          'Each type of invisible braces has its advantages. Clear aligners offer the most flexibility, being completely removable for eating and cleaning. Lingual braces work continuously like traditional braces but remain hidden behind your teeth. Some patients prefer ceramic braces with tooth-coloured brackets as a middle ground—not completely invisible but far less noticeable than metal alternatives.',
        ]
      },
      {
        h2: 'Who Should Consider Invisible Braces?',
        paragraphs: [
          'Invisible braces are particularly popular among adults who want to improve their smiles without the aesthetic impact of traditional metal braces. Professionals in client-facing roles, people who frequently appear in photos or videos, and anyone who feels self-conscious about wearing visible orthodontic appliances are ideal candidates. Teenagers who are reluctant to wear traditional braces also often embrace clear aligner options.',
          'From a clinical perspective, invisible braces can treat most common orthodontic issues including crowding, spacing, and various bite problems. However, very complex cases may still require traditional braces for optimal results. During your consultation, your provider will assess whether invisible braces can effectively treat your specific condition and recommend the most appropriate option for your needs.',
        ]
      },
      {
        h2: 'Living with Invisible Braces',
        paragraphs: [
          'One of the greatest advantages of invisible braces is how easily they fit into your lifestyle. Clear aligners can be removed for important meetings, special occasions, meals, and oral hygiene routines. You won\'t face dietary restrictions or struggle with food getting caught in brackets and wires. Most people adjust to wearing aligners within a few days and quickly forget they have them in.',
          'Lingual braces require more adjustment initially, as your tongue needs time to adapt to the brackets on the back of your teeth. Speech may be slightly affected for the first few weeks, but most patients adapt quickly. Regardless of which invisible braces you choose, treatment requires commitment—wearing aligners for 20-22 hours daily or attending regular adjustment appointments for lingual braces ensures you achieve the best possible results in the shortest time.',
        ]
      }
    ],
    priceRange: '£1,500 - £6,000',
  },
  'invisalign-cost': {
    heroTitle: 'Invisalign Cost UK',
    heroSubtitle: 'Transparent pricing for clear aligners. Understand what affects Invisalign costs and find affordable treatment options.',
    benefits: [
      { icon: '💷', title: 'From £1,500', desc: 'Treatments for every budget' },
      { icon: '📊', title: 'Clear Pricing', desc: 'Know exactly what you\'ll pay' },
      { icon: '💳', title: '0% Finance', desc: 'Spread payments interest-free' },
      { icon: '🎁', title: 'All-Inclusive', desc: 'No hidden costs or extras' },
    ],
    mainContent: [
      {
        h2: 'Understanding Invisalign Pricing',
        paragraphs: [
          'Invisalign costs in the UK typically range from £1,500 to £5,500, with the price largely determined by the complexity of your case and the type of treatment required. Simpler cases requiring minor adjustments can be treated with Invisalign Express or i7 for £1,500-£2,500. Moderate cases typically use Invisalign Lite at £2,500-£3,500, while comprehensive Invisalign Full treatment for complex alignment issues ranges from £3,500 to £5,500 or more.',
          'Several factors influence your final Invisalign cost. The severity of misalignment is the primary factor—more complex cases require more aligners and longer treatment times. Geographic location also plays a role, with practices in London and the South East typically charging more than those in other regions. The experience level of your provider and the facilities they offer can also affect pricing.',
        ]
      },
      {
        h2: 'What\'s Included in the Price?',
        paragraphs: [
          'When comparing Invisalign quotes, understanding what\'s included is essential. Comprehensive packages typically cover your initial consultation and examination, 3D digital scanning, customised treatment planning with ClinCheck preview, all aligner sets needed throughout treatment, progress monitoring appointments, and retainers to maintain your results. Some practices also include teeth whitening or other complementary treatments.',
          'Be wary of quotes that seem unusually low—they may exclude essential elements like retainers, refinement aligners, or sufficient progress appointments. Ask each provider for a detailed breakdown of what\'s included and any potential additional costs. Reputable practices offer transparent, all-inclusive pricing so you know exactly what you\'re paying for with no surprises during treatment.',
        ]
      },
      {
        h2: 'Making Invisalign Affordable',
        paragraphs: [
          'Most UK dental practices recognise that Invisalign represents a significant investment and offer flexible payment options to make treatment accessible. 0% interest finance plans are commonly available, allowing you to spread the cost over 12-24 months with manageable monthly payments. Some practices offer pay-as-you-go options where you pay in instalments throughout your treatment rather than upfront.',
          'Comparing quotes from multiple providers is the best way to find competitive Invisalign pricing without compromising on quality. Our service connects you with certified providers who offer free consultations and transparent pricing. By getting quotes from 2-3 practices, you can compare not just prices but also the experience level of providers, what\'s included in each package, and the payment options available. This ensures you find the best value for your specific treatment needs.',
        ]
      }
    ],
    priceRange: '£1,500 - £5,500',
  },
  'adult-braces': {
    heroTitle: 'Adult Braces',
    heroSubtitle: 'It\'s never too late for a perfect smile. Discover orthodontic options designed specifically for adult lifestyles.',
    benefits: [
      { icon: '👨‍💼', title: 'Professional Fit', desc: 'Discreet options for work' },
      { icon: '⏰', title: 'Efficient Treatment', desc: 'Modern tech speeds results' },
      { icon: '🎯', title: 'Tailored Plans', desc: 'Treatment for adult needs' },
      { icon: '💪', title: 'Lasting Results', desc: 'Investment for life' },
    ],
    mainContent: [
      {
        h2: 'Why More Adults Are Choosing Braces',
        paragraphs: [
          'Adult orthodontics has seen remarkable growth over the past decade, with more people than ever seeking to improve their smiles later in life. The development of discreet options like clear aligners and ceramic braces has removed the stigma previously associated with adult braces. Many adults who couldn\'t afford or access orthodontic treatment as teenagers are now able to achieve the smile they\'ve always wanted.',
          'The motivations for adult orthodontics are diverse. Some adults seek treatment for cosmetic reasons, wanting to feel more confident in professional and social situations. Others address functional issues like bite problems that have worsened over time or cause jaw pain. Many adults whose teenage braces results have relapsed now choose to straighten their teeth again with modern, more comfortable options.',
        ]
      },
      {
        h2: 'Best Braces Options for Adults',
        paragraphs: [
          'Clear aligners like Invisalign are the most popular choice among adults due to their invisibility and convenience. However, they\'re not the only option. Lingual braces offer the effectiveness of traditional braces while remaining completely hidden behind teeth. Ceramic braces use tooth-coloured brackets that blend with your smile. Each option has advantages depending on your specific case, lifestyle, and preferences.',
          'During your consultation, your orthodontist or dentist will assess which treatment can best address your alignment issues. Clear aligners work excellently for most adult cases but may not be suitable for severe bite problems or significant tooth rotations. Your provider will explain which options can achieve your goals and help you choose the treatment that best fits your lifestyle and budget.',
        ]
      },
      {
        h2: 'What Adult Patients Should Know',
        paragraphs: [
          'Adult orthodontics differs from teenage treatment in several ways. Adult teeth have been in position longer and may take slightly more time to move. However, adults are typically more committed to treatment compliance, often achieving results faster than anticipated. Most adult treatments take 12-24 months, with some cases completed in as little as 6 months.',
          'One important consideration for adults is retention. Because adult teeth have a stronger tendency to return to their original positions, wearing retainers as directed after treatment is crucial for maintaining results. Most orthodontists recommend wearing retainers every night indefinitely—a small commitment to protect your investment in a beautiful, healthy smile. Your provider will explain retention requirements during your consultation.',
        ]
      }
    ],
    priceRange: '£1,500 - £6,000',
  },
}

export async function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = services.find(s => s.slug === params.service)
  if (!service) return { title: 'Service Not Found' }

  return {
    title: `${service.title} UK | Free Consultation & 0% Finance`,
    description: `Get ${service.keyword.toLowerCase()} from certified UK providers. Compare prices, find local dentists, and start your smile journey with free consultations available.`,
    keywords: [service.keyword, `${service.keyword} UK`, `${service.keyword} cost`, `${service.keyword} near me`, `best ${service.keyword}`, `${service.keyword} price`],
  }
}

export default function ServicePage({ params }: PageProps) {
  const service = services.find(s => s.slug === params.service)
  if (!service) notFound()

  const content = serviceContent[params.service]
  const popularCities = cities.filter(c => c.tier === 1)

  return (
    <>
      {/* Hero */}
      <section className="relative hero-gradient-warm overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        
        <div className="container-main relative py-16 md:py-20">
          <nav className="flex items-center gap-2 text-sm text-violet-200 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-white font-medium">{service.title}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="heading-1 text-white mb-6">
                <span className="text-teal-400">{content.heroTitle.split(' ')[0]}</span>{' '}
                {content.heroTitle.split(' ').slice(1).join(' ')}
              </h1>
              <p className="text-xl text-violet-100 mb-8 leading-relaxed">{content.heroSubtitle}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.benefits.map((benefit) => (
                  <div key={benefit.title} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl mb-2">{benefit.icon}</div>
                    <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
                    <p className="text-violet-200 text-sm">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <QuoteForm variant="hero" serviceName={service.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <div className="max-w-4xl mx-auto prose-content text-lg">
            {content.mainContent.map((section, i) => (
              <div key={i} className={i > 0 ? 'mt-12' : ''}>
                <h2 className="heading-2 text-slate-900 mb-6">{section.h2}</h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="section-padding bg-slate-50">
        <div className="container-main">
          <h2 className="heading-2 text-slate-900 mb-4 text-center">{service.title} Across the UK</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto text-center mb-12">
            Find certified {service.keyword.toLowerCase()} providers in major cities nationwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {popularCities.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="bg-white hover:bg-violet-50 px-4 py-3 rounded-xl text-center text-slate-700 hover:text-violet-600 font-medium transition-all border border-slate-100 hover:border-violet-200"
              >
                {city.name}
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/locations" className="btn-secondary">
              View All Locations
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding hero-gradient">
        <div className="container-main text-center">
          <h2 className="heading-2 text-white mb-4">Ready to Transform Your Smile?</h2>
          <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
            Get a free consultation from certified providers and start your journey to a confident smile.
          </p>
          <Link href="/quote" className="btn-accent text-lg">
            Get Free Consultation
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
