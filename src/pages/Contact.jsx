/* eslint-disable no-unused-vars */
// src/pages/Contact.jsx
import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Mail, MapPin, Phone, Send, CheckCircle, AlertCircle,
  Twitter, Github, Linkedin, MessageCircle, Clock, 
  Users, Globe, Award, Copy, CheckCheck, Heart
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { getSiteStats } from "../data";
import { authors } from "../data/authors";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const floatAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Get stats
const stats = getSiteStats();

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@afristack.com",
    description: "For general inquiries and partnerships",
    action: "mailto:hello@afristack.com",
    color: "from-[#0E7490] to-[#22C55E]",
    bgColor: "bg-[#0E7490]/10"
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Lagos, Nigeria",
    description: "3rd Floor, Tech Hub Building, VI",
    action: "https://maps.google.com/?q=Lagos,Nigeria",
    color: "from-[#22C55E] to-[#0E7490]",
    bgColor: "bg-[#22C55E]/10"
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+234 (0) 123 456 789",
    description: "Mon-Fri, 9am - 6pm WAT",
    action: "tel:+234123456789",
    color: "from-[#0E7490] to-[#22C55E]",
    bgColor: "bg-[#0E7490]/10"
  },
  {
    icon: MessageCircle,
    label: "Live Chat",
    value: "Available 24/7",
    description: "Get instant answers from our team",
    action: "#",
    color: "from-[#22C55E] to-[#0E7490]",
    bgColor: "bg-[#22C55E]/10"
  }
];

const faqs = [
  {
    question: "How can I contribute to AfriStack?",
    answer: "We welcome contributors! Send us your article ideas, tutorials, or tech stories through our contribution form. Our editorial team will review and guide you through the process.",
    category: "Contributors"
  },
  {
    question: "Do you offer mentorship programs?",
    answer: "Yes! We run quarterly mentorship programs pairing experienced developers with beginners. Sign up for our newsletter to be notified when applications open.",
    category: "Community"
  },
  {
    question: "Can I advertise on AfriStack?",
    answer: "We offer various sponsorship and advertising opportunities. Contact our partnerships team at partnerships@afristack.com for rates and options.",
    category: "Partnerships"
  },
  {
    question: "How do I report an issue?",
    answer: "For technical issues with the website, content corrections, or to report inappropriate content, please email support@afristack.com or use the contact form.",
    category: "Support"
  },
  {
    question: "How long does it take to get a response?",
    answer: "We typically respond within 24 hours during weekdays. For urgent matters, please use the live chat feature.",
    category: "Support"
  },
  {
    question: "Can I collaborate with AfriStack?",
    answer: "Absolutely! We're always open to collaborations with tech communities, companies, and educational institutions. Reach out to our partnerships team.",
    category: "Partnerships"
  }
];

const responseMetrics = [
  { icon: Clock, label: "Avg Response Time", value: "< 2 hours", color: "text-[#0E7490]" },
  { icon: Users, label: "Community Size", value: "50K+", color: "text-[#22C55E]" },
  { icon: Globe, label: "Countries Served", value: "30+", color: "text-[#0E7490]" },
  { icon: Award, label: "Satisfaction Rate", value: "98%", color: "text-[#22C55E]" }
];

const teamContacts = authors.slice(0, 3).map(author => ({
  name: author.name,
  role: author.role,
  avatar: author.avatar,
  email: `${author.name.toLowerCase().replace(' ', '.')}@afristack.com`,
  social: author.social
}));

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@afristack.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]"
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0E7490]/10 to-[#22C55E]/10 dark:from-[#0E7490]/20 dark:to-[#22C55E]/20 py-20">
        {/* Animated background elements */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#0E7490] rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#22C55E] rounded-full blur-3xl" />
        </motion.div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block mb-6"
            >
              <Badge variant="accent" size="lg" className="px-6 py-2">
                <Mail className="h-4 w-4 mr-2" />
                Get in Touch
              </Badge>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-[#0B1220] dark:text-[#F8FAFC]">Let's </span>
              <span className="bg-gradient-to-r from-[#0E7490] to-[#22C55E] bg-clip-text text-transparent">
                Connect
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#94A3B8] mb-8 leading-relaxed">
              Have a question, partnership opportunity, or just want to say hello? 
              We'd love to hear from you. Our team typically responds within 24 hours.
            </p>

            {/* Quick Stats */}
            <motion.div 
              className="flex flex-wrap justify-center gap-6"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {responseMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  variants={fadeInUp}
                  className="flex items-center gap-2"
                >
                  <metric.icon className={`h-5 w-5 ${metric.color}`} />
                  <span className="text-sm text-[#94A3B8]">{metric.label}:</span>
                  <span className="text-sm font-bold text-[#0B1220] dark:text-[#F8FAFC]">
                    {metric.value}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="container mx-auto px-4 -mt-10 relative z-20">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {contactInfo.map((info, index) => (
            <motion.a
              key={info.label}
              href={info.action}
              target={info.label === "Visit Us" ? "_blank" : "_self"}
              rel="noopener noreferrer"
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="block"
            >
              <Card className="p-6 text-center h-full hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden">
                {/* Animated background */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                <div className="relative">
                  <motion.div 
                    className={`w-16 h-16 ${info.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <info.icon className={`h-8 w-8 text-[#0E7490] dark:text-[#22C55E]`} />
                  </motion.div>
                  
                  <h3 className="font-semibold text-lg text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                    {info.label}
                  </h3>
                  <p className="text-[#0E7490] dark:text-[#22C55E] font-medium mb-2">
                    {info.value}
                  </p>
                  <p className="text-sm text-[#94A3B8]">
                    {info.description}
                  </p>
                </div>
              </Card>
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 relative overflow-hidden">
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-20 -right-20 w-40 h-40 bg-[#0E7490]/5 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <motion.div 
                className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#22C55E]/5 rounded-full"
                animate={{ scale: [1.2, 1, 1.2] }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative">
                <h2 className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                  Send us a Message
                </h2>
                <p className="text-[#94A3B8] mb-6">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                {/* Success Message */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-lg flex items-center gap-3 text-[#22C55E]"
                  >
                    <CheckCircle className="h-5 w-5 flex-shrink-0" />
                    <span>Thank you! Your message has been sent successfully. We'll respond within 24 hours.</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors resize-none"
                      placeholder="Tell us about your inquiry..."
                    />
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full md:w-auto gap-2"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Office Map Image */}
            <Card className="p-6 overflow-hidden group">
              <motion.div 
                className="aspect-video rounded-lg overflow-hidden mb-4 relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Our office in Lagos"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1220] to-transparent opacity-0 group-hover:opacity-50 transition-opacity"
                />
              </motion.div>
              
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                    Visit Our Hub
                  </h3>
                  <p className="text-[#94A3B8] text-sm mb-2">
                    Our doors are open! Come by for coffee, collaboration, or just to say hi.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-[#94A3B8]">
                    <MapPin className="h-4 w-4 text-[#0E7490]" />
                    <span>3rd Floor, Tech Hub Building, Victoria Island, Lagos, Nigeria</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCopyEmail}
                  className="p-2 bg-[#0E7490]/10 text-[#0E7490] rounded-lg hover:bg-[#0E7490] hover:text-white transition-colors"
                >
                  {copied ? <CheckCheck className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                </motion.button>
              </div>
            </Card>

            {/* Quick Contact */}
            {/* <Card className="p-6">
              <h3 className="font-semibold text-lg text-[#0B1220] dark:text-[#F8FAFC] mb-4">
                Quick Contact
              </h3>
              <div className="space-y-4">
                <motion.div 
                  className="flex items-center justify-between p-3 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg border border-[#94A3B8]/20"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#0E7490]" />
                    <span className="text-sm text-[#94A3B8]">General Inquiries:</span>
                  </div>
                  <span className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">hello@afristack.com</span>
                </motion.div>

                <motion.div 
                  className="flex items-center justify-between p-3 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg border border-[#94A3B8]/20"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-[#22C55E]" />
                    <span className="text-sm text-[#94A3B8]">Contributors:</span>
                  </div>
                  <span className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">write@afristack.com</span>
                </motion.div>

                <motion.div 
                  className="flex items-center justify-between p-3 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg border border-[#94A3B8]/20"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-[#0E7490]" />
                    <span className="text-sm text-[#94A3B8]">Partnerships:</span>
                  </div>
                  <span className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">partners@afristack.com</span>
                </motion.div>
              </div>
            </Card> */}

            {/* Team Contacts */}
            {/* <Card className="p-6">
              <h3 className="font-semibold text-lg text-[#0B1220] dark:text-[#F8FAFC] mb-4">
                Contact Team Members
              </h3>
              <div className="space-y-4">
                {teamContacts.map((contact, index) => (
                  <motion.div
                    key={contact.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg border border-[#94A3B8]/20 hover:border-[#0E7490] transition-colors"
                  >
                    <img 
                      src={contact.avatar} 
                      alt={contact.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">
                        {contact.name}
                      </p>
                      <p className="text-xs text-[#94A3B8]">{contact.role}</p>
                    </div>
                    <a 
                      href={`mailto:${contact.email}`}
                      className="p-2 bg-[#0E7490]/10 text-[#0E7490] rounded-lg hover:bg-[#0E7490] hover:text-white transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </motion.div>
                ))}
              </div>
            </Card> */}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
            Frequently Asked <span className="text-[#0E7490] dark:text-[#22C55E]">Questions</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Find quick answers to common questions about AfriStack.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="p-6 h-full hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
              >
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="outline" size="sm" className="mb-2">
                    {faq.category}
                  </Badge>
                  <motion.div
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AlertCircle className="h-4 w-4 text-[#94A3B8] group-hover:text-[#0E7490]" />
                  </motion.div>
                </div>
                <h3 className="font-semibold text-lg text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                  {faq.question}
                </h3>
                <motion.p 
                  className="text-[#94A3B8] text-sm leading-relaxed"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: activeFaq === index ? "auto" : 0,
                    opacity: activeFaq === index ? 1 : 0,
                    marginTop: activeFaq === index ? 12 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {faq.answer}
                </motion.p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Media Section */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="p-8 text-center bg-gradient-to-r from-[#0E7490] to-[#22C55E] text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Connect With Us on Social Media
            </h2>
            <p className="mb-8 opacity-90">
              Follow us for daily tech tips, updates, and community highlights.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a 
                href="#" 
                whileHover={{ y: -5, scale: 1.1 }}
                className="p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -5, scale: 1.1 }}
                className="p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <Github className="h-6 w-6" />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -5, scale: 1.1 }}
                className="p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </motion.a>
              <motion.a 
                href="#" 
                whileHover={{ y: -5, scale: 1.1 }}
                className="p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="h-6 w-6" />
              </motion.a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/20">
              <div>
                <p className="text-2xl font-bold">{stats.posts.total}+</p>
                <p className="text-sm opacity-80">Articles</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.authors.total}</p>
                <p className="text-sm opacity-80">Authors</p>
              </div>
              <div>
                <p className="text-2xl font-bold">30+</p>
                <p className="text-sm opacity-80">Countries</p>
              </div>
              <div>
                <p className="text-2xl font-bold">24/7</p>
                <p className="text-sm opacity-80">Support</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>
    </motion.div>
  );
}
