import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  ArrowRight,
  Receipt,
  FileText,
  Calculator,
  BookOpen,
  Briefcase,
  FileSignature,
  Code,
  Megaphone,
  PenTool,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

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

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(`${API}/services`);
        setServices(response.data);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };
    fetchServices();
  }, []);

  const categories = ["All", ...new Set(services.map((s) => s.category))];
  
  const filteredServices = activeCategory === "All" 
    ? services 
    : services.filter((s) => s.category === activeCategory);

  const serviceDetails = {
    "GST Returns": {
      features: [
        "GSTR-1, GSTR-3B Filing",
        "Annual Return Preparation",
        "Input Tax Credit Reconciliation",
        "GST Audit Support",
        "E-Way Bill Generation"
      ]
    },
    "ITR Filing": {
      features: [
        "Individual & Business Returns",
        "Tax Planning & Optimization",
        "Advance Tax Calculation",
        "Refund Processing",
        "Tax Notice Handling"
      ]
    },
    "TDS Returns": {
      features: [
        "Quarterly TDS Filing",
        "Form 16/16A Generation",
        "Challan Verification",
        "Lower Deduction Certificate",
        "TDS Reconciliation"
      ]
    },
    "Accounting Services": {
      features: [
        "Complete Bookkeeping",
        "Financial Statement Preparation",
        "Bank Reconciliation",
        "Payroll Management",
        "MIS Reports"
      ]
    },
    "Business Consultancy": {
      features: [
        "Business Planning",
        "Financial Advisory",
        "Compliance Management",
        "Growth Strategy",
        "Risk Assessment"
      ]
    },
    "EPC Tendering": {
      features: [
        "Tender Identification",
        "Document Preparation",
        "Technical Bid Creation",
        "Financial Bid Support",
        "Post-Submission Follow-up"
      ]
    },
    "Web Development": {
      features: [
        "Custom Website Design",
        "E-commerce Solutions",
        "Responsive Development",
        "SEO Optimization",
        "Website Maintenance"
      ]
    },
    "Digital Marketing": {
      features: [
        "Social Media Management",
        "Google Ads & PPC",
        "SEO Services",
        "Email Marketing",
        "Brand Strategy"
      ]
    },
    "Content Creation": {
      features: [
        "Website Content",
        "Blog Writing",
        "Social Media Content",
        "Marketing Collaterals",
        "Video Scripts"
      ]
    }
  };

  return (
    <div className="pt-20" data-testid="services-page">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              Our Services
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] font-['Outfit'] leading-tight mb-6">
              Comprehensive Business Solutions
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              From tax compliance to digital transformation, we provide end-to-end 
              services to help your business thrive in today's competitive landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === category
                    ? "bg-[#000080] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                data-testid={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-white" data-testid="services-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Briefcase;
              const details = serviceDetails[service.title] || { features: [] };
              
              return (
                <div
                  key={service.id}
                  className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-[#000080]/20 transition-all duration-300"
                  data-testid={`service-detail-${service.id}`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#000080]/10 flex items-center justify-center mb-6">
                    <IconComponent className="w-8 h-8 text-[#000080]" />
                  </div>
                  
                  <span className="inline-block px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold rounded-full mb-4">
                    {service.category}
                  </span>
                  
                  <h3 className="text-2xl font-bold text-[#0F172A] font-['Outfit'] mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {details.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-[#000080] text-[#000080] hover:bg-[#000080] hover:text-white"
                  >
                    <Link to="/contact">
                      Get Quote
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#000080]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-['Outfit'] mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Contact us to discuss your specific requirements. We create tailored 
            packages to meet your unique business needs.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-[#000080] hover:bg-gray-100"
            data-testid="custom-solution-btn"
          >
            <Link to="/contact">
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
