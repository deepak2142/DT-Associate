import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Default blog posts for display
const defaultBlogs = [
  {
    id: "1",
    title: "GST Filing Deadlines for FY 2024-25: A Complete Guide",
    excerpt: "Stay compliant with all GST filing deadlines. Here's your comprehensive guide to GSTR-1, GSTR-3B, and annual return due dates.",
    content: "",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600",
    category: "Tax Updates",
    author: "Deepak Jangid",
    created_at: "2024-12-15T10:00:00Z"
  },
  {
    id: "2",
    title: "How to Choose the Right Business Structure in India",
    excerpt: "Proprietorship, Partnership, LLP, or Private Limited? Learn which business structure suits your needs best.",
    content: "",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600",
    category: "Business Tips",
    author: "Deepak Jangid",
    created_at: "2024-12-10T10:00:00Z"
  },
  {
    id: "3",
    title: "Digital Marketing Strategies for Small Businesses in 2025",
    excerpt: "Boost your online presence with these proven digital marketing strategies tailored for small businesses.",
    content: "",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    category: "Digital Marketing",
    author: "Deepak Jangid",
    created_at: "2024-12-05T10:00:00Z"
  },
  {
    id: "4",
    title: "Understanding TDS: A Beginner's Guide",
    excerpt: "Everything you need to know about Tax Deducted at Source (TDS), rates, and compliance requirements.",
    content: "",
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=600",
    category: "Tax Updates",
    author: "Deepak Jangid",
    created_at: "2024-11-28T10:00:00Z"
  },
  {
    id: "5",
    title: "EPC Tender Filing: Tips for Success",
    excerpt: "Learn the key strategies to improve your success rate in government and private tender filings.",
    content: "",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
    category: "Tendering",
    author: "Deepak Jangid",
    created_at: "2024-11-20T10:00:00Z"
  },
  {
    id: "6",
    title: "Why Every Business Needs a Professional Website",
    excerpt: "Discover how a well-designed website can transform your business and attract more customers.",
    content: "",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600",
    category: "Web Development",
    author: "Deepak Jangid",
    created_at: "2024-11-15T10:00:00Z"
  }
];

const BlogPage = () => {
  const [blogs, setBlogs] = useState(defaultBlogs);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${API}/blog`);
        if (response.data && response.data.length > 0) {
          setBlogs(response.data);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        // Keep default blogs on error
      }
    };
    fetchBlogs();
  }, []);

  const categories = ["All", ...new Set(blogs.map((b) => b.category))];
  
  const filteredBlogs = selectedCategory === "All"
    ? blogs
    : blogs.filter((b) => b.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <div className="pt-20" data-testid="blog-page">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-3">
              Blog & News
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] font-['Outfit'] leading-tight mb-6">
              Latest Insights & Updates
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Stay informed with the latest news, tips, and insights about taxation, 
              business compliance, and digital marketing.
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
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-[#000080] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                data-testid={`blog-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 lg:py-24 bg-white" data-testid="blog-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#000080]/20 transition-all duration-300 group"
                data-testid={`blog-card-${blog.id}`}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#000080] text-white text-xs font-semibold rounded-full">
                    {blog.category}
                  </span>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(blog.created_at)}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {blog.author}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-[#0F172A] font-['Outfit'] mb-3 line-clamp-2 group-hover:text-[#000080] transition-colors">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  <button className="flex items-center gap-2 text-[#000080] font-medium hover:gap-3 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredBlogs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No blog posts found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] font-['Outfit'] mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-600 mb-8">
            Subscribe to our newsletter and never miss important tax updates, business tips, 
            and industry insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000080]/20 focus:border-[#000080]"
              data-testid="newsletter-email"
            />
            <Button
              className="bg-[#000080] hover:bg-[#000066] text-white px-6"
              data-testid="newsletter-subscribe-btn"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#000080]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-['Outfit'] mb-6">
            Have Questions?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Our team is here to help. Get in touch for personalized advice and support.
          </p>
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
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
