import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Award, 
  Users, 
  Target, 
  Shield,
  CheckCircle2,
  MapPin,
  Phone,
  Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutPage = () => {
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "500+", label: "Happy Clients" },
    { value: "1000+", label: "Projects Completed" },
    { value: "99%", label: "Client Satisfaction" }
  ];

  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every service we provide, ensuring the highest quality standards."
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Transparency and honesty are the foundations of our client relationships."
    },
    {
      icon: Users,
      title: "Client Focus",
      description: "Your success is our priority. We tailor our services to meet your unique needs."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "We stay updated with the latest trends and technologies to serve you better."
    }
  ];

  return (
    <div className="pt-20" data-testid="about-page">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
                About Us
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] font-['Outfit'] leading-tight mb-6">
                Your Trusted Business Partner
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                DT Associate is a leading consultancy firm based in Jodhpur, Rajasthan, 
                providing comprehensive business solutions to help enterprises grow and 
                succeed in today's competitive market.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-[#000080] hover:bg-[#000066] text-white"
                data-testid="about-cta-btn"
              >
                <Link to="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600"
                alt="Team at work"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#000080] text-white p-6 rounded-xl shadow-lg">
                <p className="text-4xl font-bold">10+</p>
                <p className="text-sm opacity-90">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#000080]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <p className="text-4xl lg:text-5xl font-bold text-white font-['Outfit']">
                  {stat.value}
                </p>
                <p className="text-white/70 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 lg:py-32 bg-white" data-testid="founder-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
                Meet the Founder
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit'] mb-6">
                Deepak Jangid
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                With over a decade of experience in business consultancy, finance, and 
                digital services, Deepak Jangid founded DT Associate with a vision to 
                provide comprehensive business solutions to enterprises in Jodhpur and beyond.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                His expertise spans across taxation, accounting, EPC tendering, and digital 
                marketing. Under his leadership, DT Associate has grown to become one of 
                the most trusted consultancy firms in Rajasthan, serving over 500 satisfied clients.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-gray-600">Jodhpur, Rajasthan, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37]" />
                  <a href="tel:+916375919135" className="text-gray-600 hover:text-[#000080]">
                    +91 6375919135
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37]" />
                  <a href="mailto:deepjangid369@gmail.com" className="text-gray-600 hover:text-[#000080]">
                    deepjangid369@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://instagram.com/whodeepjangid09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:border-[#000080] hover:text-[#000080] transition-colors"
                >
                  @whodeepjangid09
                </a>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=500"
                  alt="Deepak Jangid - Founder"
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                  <p className="text-sm font-medium text-gray-600">Founder & CEO</p>
                  <p className="text-xl font-bold text-[#000080]">DT Associate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-[#F8FAFC]" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-left mb-16">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              Our Values
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit']">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg hover:border-[#000080]/20 transition-all"
                data-testid={`value-${index}`}
              >
                <div className="w-14 h-14 rounded-xl bg-[#000080]/10 flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-[#000080]" />
                </div>
                <h3 className="text-xl font-semibold text-[#0F172A] font-['Outfit'] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
                Why Choose Us
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] font-['Outfit'] mb-8">
                Your Success Is Our Priority
              </h2>
              
              <div className="space-y-6">
                {[
                  "Expert team with 10+ years of industry experience",
                  "Personalized solutions tailored to your business needs",
                  "Timely delivery and transparent communication",
                  "Competitive pricing with no hidden charges",
                  "24/7 support for urgent requirements",
                  "100% compliance and accuracy guaranteed"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                alt="Team collaboration"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#000080]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-['Outfit'] mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Ready to take your business to the next level? Get in touch with us today 
            for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-[#000080] hover:bg-gray-100"
            >
              <Link to="/contact">
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              <a href="tel:+916375919135">Call Now</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
