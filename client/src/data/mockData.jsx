import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';
import project4 from '@/assets/project-4.jpg';
import project5 from '@/assets/project-5.jpg';
import client1 from '@/assets/client-1.jpg';
import client2 from '@/assets/client-2.jpg';
import client3 from '@/assets/client-3.jpg';

export const projects = [
  {
    id: 1,
    name: "DriveEase",
    category: "Consultation",
    description: "A premium car rental mobile application with seamless booking experience and real-time vehicle tracking.",
    location: "San Francisco, CA",
    image: project1,
  },
  {
    id: 2,
    name: "CryptoVault",
    category: "Design",
    description: "Advanced cryptocurrency trading platform with real-time analytics and portfolio management.",
    location: "New York, NY",
    image: project2,
  },
  {
    id: 3,
    name: "ShopSmart",
    category: "Marketing & Design",
    description: "Modern e-commerce mobile app with personalized shopping experience and smart recommendations.",
    location: "Los Angeles, CA",
    image: project3,
  },
  {
    id: 4,
    name: "PropertyHub",
    category: "Consultation & Marketing",
    description: "Real estate management software with property listings, analytics, and client management.",
    location: "Chicago, IL",
    image: project4,
  },
  {
    id: 5,
    name: "MediBook",
    category: "Consultation",
    description: "Healthcare appointment booking app connecting patients with doctors seamlessly.",
    location: "Boston, MA",
    image: project5,
  },
];

export const clients = [
  {
    id: 1,
    name: "Sarah Mitchell",
    designation: "CEO, TechVentures",
    description: "Working with this team was an absolute pleasure. They transformed our digital presence and delivered a product that exceeded all expectations. Highly recommend!",
    image: client1,
  },
  {
    id: 2,
    name: "James Anderson",
    designation: "Brand Designer",
    description: "Exceptional attention to detail and creative solutions. The team understood our vision perfectly and brought it to life with stunning designs.",
    image: client2,
  },
  {
    id: 3,
    name: "Robert Chen",
    designation: "CEO, Foreclosure Inc",
    description: "Professional, responsive, and incredibly talented. They delivered our project on time and the quality was outstanding. A truly reliable partner.",
    image: client3,
  },
];

export const contactSubmissions = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john@example.com",
    mobile: "+1 555-0123",
    city: "New York",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    fullName: "Jane Smith",
    email: "jane@example.com",
    mobile: "+1 555-0456",
    city: "Los Angeles",
    createdAt: "2024-01-14",
  },
];

export const subscribers = [
  { id: 1, email: "subscriber1@example.com", createdAt: "2024-01-15" },
  { id: 2, email: "subscriber2@example.com", createdAt: "2024-01-14" },
  { id: 3, email: "subscriber3@example.com", createdAt: "2024-01-13" },
];
