# DT Associate Website - PRD

## Project Overview
A professional consultancy website for DT Associate based in Jodhpur, Rajasthan, providing comprehensive business services.

## Owner Details
- **Name:** Deepak Jangid
- **Location:** Jodhpur, Rajasthan, India
- **Phone:** +91 6375919135
- **Email:** deepjangid369@gmail.com
- **Social Media:** @whodeepjangid09

## Core Requirements (Static)
1. Clean & Corporate light theme with Ashok Chakra Blue (#000080)
2. Services: GST Returns, ITR Filing, TDS Returns, Accounting, Business Consultancy, EPC Tendering, Web Development, Digital Marketing, Content Creation
3. Contact form storing in MongoDB database
4. Blog/News section
5. Client testimonials
6. Service pricing table
7. Live WhatsApp chat button
8. FAQ section

## User Personas
1. **Business Owners** - Need GST/ITR/TDS filing services
2. **Individuals** - Need personal tax filing assistance  
3. **Companies** - Need EPC tender filing and digital services
4. **Startups** - Need web development and digital marketing

## Architecture
- **Frontend:** React with Shadcn UI, Tailwind CSS
- **Backend:** FastAPI (Python)
- **Database:** MongoDB
- **Styling:** Outfit (headings), Plus Jakarta Sans (body) fonts

## What's Been Implemented (Jan 2025)

### Pages Created
- ✅ Homepage (Hero, Services, Pricing, Testimonials, FAQ, CTA)
- ✅ Services Page (9 services with category filter)
- ✅ About Page (Deepak Jangid profile, values, stats)
- ✅ Blog Page (6 default articles with category filter)
- ✅ Contact Page (Form with service dropdown, map)

### Components Created
- ✅ Navbar (Desktop + Mobile responsive)
- ✅ Footer (Contact info, social links, quick links)
- ✅ WhatsApp Floating Button

### Backend APIs
- ✅ GET /api/services - All 9 services
- ✅ GET /api/testimonials - Client testimonials
- ✅ GET /api/faqs - FAQ items
- ✅ GET /api/pricing - 3 pricing plans
- ✅ POST /api/contact - Contact form submission
- ✅ GET /api/blog - Blog posts

### Features
- ✅ Service category filtering
- ✅ Blog category filtering
- ✅ FAQ accordion
- ✅ Contact form with validation
- ✅ Google Maps embed
- ✅ Social media links
- ✅ Mobile responsive design
- ✅ WhatsApp integration

## Prioritized Backlog

### P0 (Critical) - Completed ✅
- Core pages and navigation
- Contact form functionality
- Service listings
- Mobile responsiveness

### P1 (High Priority) - Future
- Admin dashboard for managing contacts/blogs
- Email notification integration
- Blog post creation/editing

### P2 (Medium Priority) - Future
- User testimonial submission
- Newsletter subscription
- SEO optimization
- Analytics integration

### P3 (Low Priority) - Future
- Multi-language support (Hindi)
- Client portal
- Online appointment booking

## Next Tasks
1. Add admin dashboard for contact management
2. Implement email notifications for contact form
3. Add dynamic blog post management
4. SEO meta tags optimization
5. Add more testimonials dynamically
