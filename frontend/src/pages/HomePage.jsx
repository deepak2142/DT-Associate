import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  ChevronDown,
  Receipt,
  FileText,
  Calculator,
  BookOpen,
  Briefcase,
  FileSignature,
  Code,
  Megaphone,
  PenTool
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const iconMap = {
  receipt: Receipt,
  "file-text": FileText,
  calculator: Calculator,
  "book-open": BookOpen,
  briefcase: Briefcase,
  "file-signature": FileSignature,
  code: Code,
  megaphone: Megaphone,
  "pen-tool": PenTool,
};

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [pricing, setPricing] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, testimonialsRes, faqsRes, pricingRes] = await Promise.all([
          axios.get(`${API}/services`),
          axios.get(`${API}/testimonials`),
          axios.get(`${API}/faqs`),
          axios.get(`${API}/pricing`),
        ]);
        setServices(servicesRes.data.slice(0, 6));
        setTestimonials(testimonialsRes.data);
        setFaqs(faqsRes.data);
        setPricing(pricingRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="pt-20" data-testid="home-page">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-gray-600">Trusted by 500+ Businesses</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] font-['Outfit'] leading-tight">
                Your Partner for{" "}
                <span className="text-[#000080]">Business Success</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Comprehensive business solutions including GST returns, ITR filing, 
                accounting, EPC tendering, and digital marketing services in Jodhpur, Rajasthan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#000080] hover:bg-[#000066] text-white px-8 py-6 text-lg"
                  data-testid="hero-cta-btn"
                >
                  <Link to="/contact">
                    Get Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-2 border-[#000080] text-[#000080] hover:bg-[#F0F4FF] px-8 py-6 text-lg"
                  data-testid="hero-services-btn"
                >
                  <Link to="/services">Our Services</Link>
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-[#000080] to-[#3333cc] border-2 border-white"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">4.9/5 from 200+ reviews</p>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600"
                  alt="Professional Consultant"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg z-20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#000080]/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-[#000080]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#0F172A]">500+</p>
                    <p className="text-sm text-gray-600">Satisfied Clients</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-[#000080] text-white p-6 rounded-xl shadow-lg z-20">
                <p className="text-3xl font-bold">10+</p>
                <p className="text-sm opacity-90">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-32 bg-white" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-left mb-16">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              What We Offer
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit']">
              Our Services
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl">
              Comprehensive business solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Briefcase;
              return (
                <div
                  key={service.id}
                  className="service-card group"
                  style={{ animationDelay: `${index * 100}ms` }}
                  data-testid={`service-card-${service.id}`}
                >
                  <div className="w-14 h-14 rounded-xl bg-[#000080]/10 flex items-center justify-center mb-6 group-hover:bg-[#000080] transition-colors">
                    <IconComponent className="w-7 h-7 text-[#000080] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0F172A] font-['Outfit'] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  <span className="inline-block mt-4 text-sm font-medium text-[#D4AF37]">
                    {service.category}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-[#000080] text-[#000080] hover:bg-[#F0F4FF]"
              data-testid="view-all-services-btn"
            >
              <Link to="/services">
                View All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 lg:py-32 bg-[#F8FAFC]" data-testid="pricing-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-left mb-16">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              Pricing Plans
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit']">
              Choose Your Plan
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl">
              Flexible pricing options for businesses of all sizes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan) => (
              <div
                key={plan.id}
                className={`pricing-card ${plan.popular ? "popular" : ""}`}
                data-testid={`pricing-card-${plan.id}`}
              >
                <h3 className="text-xl font-semibold text-[#0F172A] font-['Outfit'] mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[#000080]">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={`w-full ${
                    plan.popular
                      ? "bg-[#000080] hover:bg-[#000066] text-white"
                      : "bg-white border-2 border-[#000080] text-[#000080] hover:bg-[#F0F4FF]"
                  }`}
                  data-testid={`pricing-btn-${plan.id}`}
                >
                  <Link to="/contact">Get Started</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-32 bg-white" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-left mb-16">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              Testimonials
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit']">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="testimonial-card"
                data-testid={`testimonial-${testimonial.id}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#000080] flex items-center justify-center text-white font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-[#F8FAFC]" data-testid="faq-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-left mb-16">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              FAQs
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit']">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-white rounded-xl px-6 border border-gray-200"
                data-testid={`faq-item-${faq.id}`}
              >
                <AccordionTrigger className="text-left font-semibold text-[#0F172A] hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-[#000080]" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-['Outfit'] mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Get in touch today for a free consultation and discover how we can help 
            your business succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-[#000080] hover:bg-gray-100 px-8 py-6 text-lg"
              data-testid="cta-contact-btn"
            >
              <Link to="/contact">
                Contact Us Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
              data-testid="cta-phone-btn"
            >
              <a href="tel:+916375919135">Call: +91 6375919135</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
