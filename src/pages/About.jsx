/* eslint-disable no-unused-vars */
// src/pages/About.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Users, Target, Award, Heart, Globe, BookOpen, 
  Twitter, Github, Linkedin, Mail, ChevronRight,
  MapPin, Calendar, Quote
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { authors, getFeaturedAuthors, getAuthorStats } from "../data/authors";
import { posts } from "../data/posts";
import { categories, getTotalArticlesCount } from "../data/categories";
import { afristackData, getSiteStats } from "../data";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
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

// Get data
const teamMembers = getFeaturedAuthors(6);
const stats = getSiteStats();
const totalArticles = getTotalArticlesCount();

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To empower African developers with high-quality, practical tech education and foster a thriving tech community across the continent.",
    color: "from-[#0E7490] to-[#22C55E]"
  },
  {
    icon: Heart,
    title: "Our Vision",
    description: "A future where African developers are at the forefront of global technological innovation, creating solutions that matter.",
    color: "from-[#22C55E] to-[#0E7490]"
  },
  {
    icon: Award,
    title: "Our Commitment",
    description: "Delivering accurate, up-to-date, and actionable content that helps developers grow from beginners to industry leaders.",
    color: "from-[#0E7490] to-[#22C55E]"
  }
];

const milestones = [
  {
    year: "2022",
    title: "The Beginning",
    description: "Started as a WhatsApp group with 10 developers sharing knowledge and helping each other grow.",
    icon: Users
  },
  {
    year: "2023",
    title: "First 100 Articles",
    description: "Launched our blog platform with 100 articles from developers across Africa.",
    icon: BookOpen
  },
  {
    year: "2024",
    title: "50K Monthly Readers",
    description: "Reached 50,000 monthly readers across 30+ African countries.",
    icon: Globe
  },
  {
    year: "2025",
    title: "Community Growth",
    description: "Grew to 500+ articles and 20+ regular contributors.",
    icon: Users
  },
  {
    year: "2026",
    title: "Today",
    description: "Africa's leading tech blog, empowering the next generation of developers.",
    icon: Award
  }
];

export default function About() {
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
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#0E7490] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#22C55E] rounded-full blur-3xl" />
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
                <Heart className="h-4 w-4 mr-2" />
                Built for African Developers
              </Badge>
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-[#0B1220] dark:text-[#F8FAFC]">Our </span>
              <span className="bg-gradient-to-r from-[#0E7490] to-[#22C55E] bg-clip-text text-transparent">
                Story
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#94A3B8] mb-8 leading-relaxed">
              AfriStack was born from a simple idea: African developers deserve a platform that understands their unique challenges, celebrates their achievements, and provides world-class technical content.
            </p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                {/* NEW WAY - without asChild */}
                  <Link to="/blog">
                    <Button size="lg" className="gap-2">
                      Read Our Stories
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
               {/* NEW WAY - without asChild */}
                  <Link to="/contact">
                    <Button variant="outline" size="lg">
                      Join the Community
                    </Button>
                  </Link>
                                </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 -mt-10 relative z-20">
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeInUp}>
            <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <BookOpen className="h-8 w-8 text-[#0E7490] dark:text-[#22C55E] mx-auto mb-3" />
              </motion.div>
              <p className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
                {stats.posts.total}
              </p>
              <p className="text-sm text-[#94A3B8]">Articles</p>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
              >
                <Users className="h-8 w-8 text-[#0E7490] dark:text-[#22C55E] mx-auto mb-3" />
              </motion.div>
              <p className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
                {stats.authors.total}
              </p>
              <p className="text-sm text-[#94A3B8]">Authors</p>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
              >
                <Globe className="h-8 w-8 text-[#0E7490] dark:text-[#22C55E] mx-auto mb-3" />
              </motion.div>
              <p className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
                30+
              </p>
              <p className="text-sm text-[#94A3B8]">Countries</p>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              >
                <Heart className="h-8 w-8 text-[#0E7490] dark:text-[#22C55E] mx-auto mb-3" />
              </motion.div>
              <p className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
                50K+
              </p>
              <p className="text-sm text-[#94A3B8]">Readers</p>
            </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* Our Values */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
            What <span className="text-[#0E7490] dark:text-[#22C55E]">Drives</span> Us
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Our core values shape everything we do, from the content we create to the community we build.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <motion.div key={value.title} variants={fadeInUp}>
              <Card className="p-8 h-full hover:shadow-2xl transition-all hover:-translate-y-2 group">
                <div className="relative mb-6">
                  <motion.div 
                    className={`w-20 h-20 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <value.icon className="h-10 w-10 text-white" />
                  </motion.div>
                  <motion.div 
                    className="absolute -top-2 -right-2 w-8 h-8 bg-[#22C55E] rounded-full opacity-20"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <h3 className="text-xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#94A3B8] leading-relaxed">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Our Story Timeline */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
            Our <span className="text-[#0E7490] dark:text-[#22C55E]">Journey</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            From a small WhatsApp group to Africa's leading tech blog.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#0E7490] to-[#22C55E] rounded-full" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <motion.div 
                className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#0E7490] dark:bg-[#22C55E] rounded-full border-4 border-[#F8FAFC] dark:border-[#0B1220] z-10"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Content Card */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <Card className="p-6 hover:shadow-xl transition-all group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#0E7490] to-[#22C55E] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <milestone.icon className="h-6 w-6 text-white" />
                    </div>
                    <Badge variant="accent" size="lg">{milestone.year}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-[#94A3B8]">
                    {milestone.description}
                  </p>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
            Meet the <span className="text-[#0E7490] dark:text-[#22C55E]">Team</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Passionate developers, writers, and educators working to empower the next generation of African tech talent.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {teamMembers.map((member, index) => (
            <motion.div key={member.id} variants={fadeInUp}>
              <Card className="p-6 text-center group hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="relative mb-6 inline-block">
                  <motion.img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto border-4 border-[#0E7490]/20 group-hover:border-[#0E7490] dark:group-hover:border-[#22C55E] transition-all"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  />
                  <motion.div 
                    className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#22C55E] rounded-full flex items-center justify-center text-white text-xs font-bold"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {member.articles}
                  </motion.div>
                </div>
                
                <h3 className="text-xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
                  {member.name}
                </h3>
                <p className="text-[#0E7490] dark:text-[#22C55E] font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-[#94A3B8] mb-3">
                  {member.location}
                </p>
                <p className="text-sm text-[#94A3B8] mb-4 line-clamp-2">
                  {member.bio}
                </p>
                
                <div className="flex justify-center gap-3">
                  <motion.a 
                    href={member.social?.twitter || "#"} 
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="p-2 bg-[#1DA1F2]/10 text-[#1DA1F2] rounded-lg hover:bg-[#1DA1F2] hover:text-white transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                  </motion.a>
                  <motion.a 
                    href={member.social?.linkedin || "#"} 
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="p-2 bg-[#0A66C2]/10 text-[#0A66C2] rounded-lg hover:bg-[#0A66C2] hover:text-white transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </motion.a>
                  <motion.a 
                    href={member.social?.github || "#"} 
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="p-2 bg-[#333]/10 text-[#333] dark:text-[#F8FAFC] rounded-lg hover:bg-[#333] hover:text-white transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </motion.a>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Quote Section */}
      <section className="container mx-auto px-4 pb-20">
        <Card className="bg-gradient-to-r from-[#0E7490] to-[#22C55E] p-12 md:p-16 text-center text-white relative overflow-hidden">
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          >
            <Quote className="w-full h-full" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <Quote className="h-12 w-12 mx-auto mb-6 opacity-50" />
            <p className="text-2xl md:text-3xl font-light italic mb-6 max-w-3xl mx-auto">
              "The future of technology will be built by diverse voices. AfriStack is here to amplify African developers and ensure our stories are told."
            </p>
            <div className="flex items-center justify-center gap-4">
              <img 
                src={teamMembers[0]?.avatar} 
                alt="Dr. Amara Okafor"
                className="w-16 h-16 rounded-full border-2 border-white"
              />
              <div className="text-left">
                <p className="font-bold">Dr. Amara Okafor</p>
                <p className="text-sm opacity-80">Founder & Editor-in-Chief</p>
              </div>
            </div>
          </motion.div>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-r from-[#0B1220] to-[#1a2635] p-12 md:p-16 text-center text-white border border-[#94A3B8]/20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join the AfriStack Community
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-[#94A3B8]">
              Whether you're just starting your coding journey or you're a seasoned developer, there's a place for you here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
               {/* NEW WAY - without asChild */}
                <Link to="/blog">
                  <Button 
                    variant="accent" 
                    size="lg" 
                    className="gap-2"
                  >
                    Start Reading
                    <BookOpen className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
             {/* NEW WAY - without asChild */}
              <Link to="/contact">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white hover:text-[#0B1220] gap-2"
                >
                  Become a Contributor
                  <Mail className="h-4 w-4" />
                </Button>
              </Link>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </section>
    </motion.div>
  );
}
