from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ============== Models ==============

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    service: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    service: str
    message: str

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    excerpt: str
    content: str
    image: str
    category: str
    author: str = "Deepak Jangid"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPostCreate(BaseModel):
    title: str
    excerpt: str
    content: str
    image: str
    category: str

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: str
    role: str
    content: str
    rating: int = 5
    image: Optional[str] = None

class FAQ(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    question: str
    answer: str
    category: str

# ============== API Routes ==============

@api_router.get("/")
async def root():
    return {"message": "DT Associate API - Welcome"}

# Contact Form
@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(input: ContactFormCreate):
    contact_obj = ContactForm(**input.model_dump())
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contacts.insert_one(doc)
    return contact_obj

@api_router.get("/contacts", response_model=List[ContactForm])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    for contact in contacts:
        if isinstance(contact.get('created_at'), str):
            contact['created_at'] = datetime.fromisoformat(contact['created_at'])
    return contacts

# Blog Posts
@api_router.post("/blog", response_model=BlogPost)
async def create_blog_post(input: BlogPostCreate):
    blog_obj = BlogPost(**input.model_dump())
    doc = blog_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.blogs.insert_one(doc)
    return blog_obj

@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    blogs = await db.blogs.find({}, {"_id": 0}).to_list(100)
    for blog in blogs:
        if isinstance(blog.get('created_at'), str):
            blog['created_at'] = datetime.fromisoformat(blog['created_at'])
    return blogs

@api_router.get("/blog/{blog_id}", response_model=BlogPost)
async def get_blog_post(blog_id: str):
    blog = await db.blogs.find_one({"id": blog_id}, {"_id": 0})
    if not blog:
        raise HTTPException(status_code=404, detail="Blog post not found")
    if isinstance(blog.get('created_at'), str):
        blog['created_at'] = datetime.fromisoformat(blog['created_at'])
    return blog

# Testimonials
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = await db.testimonials.find({}, {"_id": 0}).to_list(100)
    if not testimonials:
        # Return default testimonials
        return [
            {"id": "1", "name": "Rajesh Kumar", "company": "Kumar Enterprises", "role": "Managing Director", "content": "DT Associate helped us with GST compliance and ITR filing. Their expertise and professionalism is unmatched. Highly recommended!", "rating": 5, "image": None},
            {"id": "2", "name": "Priya Sharma", "company": "Sharma Textiles", "role": "Owner", "content": "Excellent service for our EPC tender filing. They guided us through the entire process and helped us win multiple government contracts.", "rating": 5, "image": None},
            {"id": "3", "name": "Amit Patel", "company": "Patel Industries", "role": "CEO", "content": "Their digital marketing services transformed our online presence. We saw 200% increase in leads within 3 months.", "rating": 5, "image": None},
            {"id": "4", "name": "Sunita Agarwal", "company": "Agarwal & Sons", "role": "Finance Head", "content": "Professional accounting services that saved us time and money. The team is responsive and knowledgeable.", "rating": 5, "image": None}
        ]
    return testimonials

# FAQs
@api_router.get("/faqs", response_model=List[FAQ])
async def get_faqs():
    faqs = await db.faqs.find({}, {"_id": 0}).to_list(100)
    if not faqs:
        # Return default FAQs
        return [
            {"id": "1", "question": "What services does DT Associate provide?", "answer": "We provide comprehensive business services including GST Return filing, ITR filing, TDS returns, accounting, consultancy, EPC tendering, web development, content creation, and digital marketing.", "category": "General"},
            {"id": "2", "question": "How can I file my GST returns through DT Associate?", "answer": "Simply contact us via phone or email, share your business details and documents, and our expert team will handle the entire GST filing process for you.", "category": "Tax Services"},
            {"id": "3", "question": "What is the process for EPC tender filing?", "answer": "We assist with tender identification, document preparation, technical bid creation, financial bid preparation, and complete submission process for government and private tenders.", "category": "Tendering"},
            {"id": "4", "question": "Do you provide website development services?", "answer": "Yes, we offer complete web development services including business websites, e-commerce platforms, and custom web applications tailored to your needs.", "category": "Digital Services"},
            {"id": "5", "question": "What are your pricing options?", "answer": "Our pricing varies based on the service and complexity. We offer competitive rates with flexible payment options. Contact us for a customized quote.", "category": "Pricing"},
            {"id": "6", "question": "How long does ITR filing take?", "answer": "ITR filing typically takes 2-5 working days depending on the complexity of your returns and document availability.", "category": "Tax Services"}
        ]
    return faqs

# Services (static data)
@api_router.get("/services")
async def get_services():
    return [
        {
            "id": "1",
            "title": "GST Returns",
            "description": "Complete GST return filing services including GSTR-1, GSTR-3B, and annual returns. Stay compliant with timely submissions.",
            "icon": "receipt",
            "category": "Tax & Finance"
        },
        {
            "id": "2",
            "title": "ITR Filing",
            "description": "Expert income tax return filing for individuals, businesses, and professionals. Maximize deductions, minimize liability.",
            "icon": "file-text",
            "category": "Tax & Finance"
        },
        {
            "id": "3",
            "title": "TDS Returns",
            "description": "TDS return preparation and filing services. Ensure compliance and avoid penalties with our expert assistance.",
            "icon": "calculator",
            "category": "Tax & Finance"
        },
        {
            "id": "4",
            "title": "Accounting Services",
            "description": "Complete bookkeeping and accounting solutions for businesses of all sizes. Maintain accurate financial records.",
            "icon": "book-open",
            "category": "Finance"
        },
        {
            "id": "5",
            "title": "Business Consultancy",
            "description": "Strategic business advice and planning. Get expert guidance for growth, compliance, and operational efficiency.",
            "icon": "briefcase",
            "category": "Consultancy"
        },
        {
            "id": "6",
            "title": "EPC Tendering",
            "description": "End-to-end tender filing services for EPC projects. From document preparation to submission and follow-up.",
            "icon": "file-signature",
            "category": "Tendering"
        },
        {
            "id": "7",
            "title": "Web Development",
            "description": "Custom website design and development. Responsive, modern websites that drive business growth.",
            "icon": "code",
            "category": "Digital"
        },
        {
            "id": "8",
            "title": "Digital Marketing",
            "description": "Comprehensive digital marketing services including SEO, social media, and paid advertising.",
            "icon": "megaphone",
            "category": "Digital"
        },
        {
            "id": "9",
            "title": "Content Creation",
            "description": "Professional content writing and creation for websites, social media, and marketing materials.",
            "icon": "pen-tool",
            "category": "Digital"
        }
    ]

# Pricing Plans
@api_router.get("/pricing")
async def get_pricing():
    return [
        {
            "id": "1",
            "name": "Basic",
            "price": "₹2,999",
            "period": "/month",
            "description": "Perfect for individuals and small businesses",
            "features": [
                "GST Return Filing (Monthly)",
                "Basic Accounting",
                "Email Support",
                "Compliance Reminders"
            ],
            "popular": False
        },
        {
            "id": "2",
            "name": "Professional",
            "price": "₹7,999",
            "period": "/month",
            "description": "Ideal for growing businesses",
            "features": [
                "Everything in Basic",
                "ITR Filing",
                "TDS Returns",
                "Business Consultancy",
                "Priority Support",
                "Dedicated Account Manager"
            ],
            "popular": True
        },
        {
            "id": "3",
            "name": "Enterprise",
            "price": "₹14,999",
            "period": "/month",
            "description": "Complete business solution",
            "features": [
                "Everything in Professional",
                "EPC Tender Filing",
                "Digital Marketing",
                "Web Development Support",
                "24/7 Priority Support",
                "Custom Solutions"
            ],
            "popular": False
        }
    ]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
