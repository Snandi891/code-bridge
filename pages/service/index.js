import { useState, useEffect } from "react";
import Head from "next/head";
import { motion, AnimatePresence } from "framer-motion";

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [services, setServices] = useState([]);

  const serviceData = [
    {
      id: 1,
      title: "Static Websites",
      description:
        "Fast, secure, and SEO-friendly static websites perfect for portfolios, blogs, and business sites.",
      features: [
        "Blazing fast performance",
        "Enhanced security",
        "SEO optimized",
        "Cost-effective",
      ],
      price: 499,
      time: "3-5 days",
      category: "website",
      imageUrl:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      color: "from-blue-400 to-blue-600",
    },
    {
      id: 2,
      title: "Dynamic Websites",
      description:
        "Interactive websites with database integration, user authentication, and real-time updates.",
      features: [
        "Database integration",
        "User authentication",
        "Content management",
        "Real-time updates",
      ],
      price: 1299,
      time: "2-3 weeks",
      category: "website",
      imageUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: false,
      color: "from-purple-400 to-purple-600",
    },
    {
      id: 3,
      title: "E-Commerce Platforms",
      description:
        "Complete online stores with payment processing, inventory management, and customer accounts.",
      features: [
        "Payment processing",
        "Inventory management",
        "Shopping cart",
        "Order tracking",
      ],
      price: 2499,
      time: "4-6 weeks",
      category: "webapp",
      imageUrl:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      color: "from-green-400 to-green-600",
    },
    {
      id: 4,
      title: "Web Applications",
      description:
        "Custom web applications tailored to your business needs with advanced functionality.",
      features: [
        "Custom functionality",
        "API integration",
        "User dashboard",
        "Advanced analytics",
      ],
      price: 3999,
      time: "6-8 weeks",
      category: "webapp",
      imageUrl:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: false,
      color: "from-red-400 to-red-600",
    },
    {
      id: 5,
      title: "Mobile Applications",
      description:
        "Cross-platform mobile apps that work seamlessly on iOS and Android devices.",
      features: [
        "iOS & Android",
        "Offline functionality",
        "Push notifications",
        "App store deployment",
      ],
      price: 4999,
      time: "8-12 weeks",
      category: "mobile",
      imageUrl:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      color: "from-indigo-400 to-indigo-600",
    },
    {
      id: 6,
      title: "Progressive Web Apps",
      description:
        "Web applications that behave like native mobile apps with offline capabilities.",
      features: [
        "App-like experience",
        "Offline functionality",
        "Home screen icon",
        "Fast loading",
      ],
      price: 3499,
      time: "4-5 weeks",
      category: "webapp",
      imageUrl:
        "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: false,
      color: "from-yellow-400 to-yellow-600",
    },
    {
      id: 7,
      title: "API Development",
      description:
        "Custom API development and integration services for your applications.",
      features: [
        "RESTful APIs",
        "GraphQL",
        "WebSocket integration",
        "Third-party API integration",
      ],
      price: 1999,
      time: "2-3 weeks",
      category: "development",
      imageUrl:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: false,
      color: "from-pink-400 to-pink-600",
    },
    {
      id: 8,
      title: "Website Maintenance",
      description:
        "Ongoing maintenance and support services to keep your website running smoothly.",
      features: [
        "Regular updates",
        "Security monitoring",
        "Backup services",
        "Performance optimization",
      ],
      price: 99,
      time: "Ongoing",
      category: "maintenance",
      imageUrl:
        "https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      color: "from-gray-400 to-gray-600",
    },
  ];

  useEffect(() => {
    // Initialize services
    let filteredServices = serviceData;

    // Apply filter
    if (activeFilter !== "all") {
      filteredServices = serviceData.filter(
        (service) => service.category === activeFilter
      );
    }

    // Apply sorting
    const sortedServices = [...filteredServices];
    switch (sortBy) {
      case "price-low":
        sortedServices.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sortedServices.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        sortedServices.sort((a, b) => b.popular - a.popular);
        break;
      default:
        // Default sorting (by id)
        sortedServices.sort((a, b) => a.id - b.id);
    }

    setServices(sortedServices);
  }, [activeFilter, sortBy]);

  const categories = [
    { id: "all", name: "All Services" },
    { id: "website", name: "Websites" },
    { id: "webapp", name: "Web Applications" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "development", name: "Development" },
    { id: "maintenance", name: "Maintenance" },
  ];

  const sortOptions = [
    { id: "default", name: "Recommended" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "popular", name: "Most Popular" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)",
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-200 opacity-10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-lg bg-purple-200 opacity-10"
            style={{
              width: Math.random() * 200 + 100,
              height: Math.random() * 200 + 100,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              rotate: `${Math.random() * 360}deg`,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <Head>
        <title>Our Services | Professional Web Development</title>
        <meta
          name="description"
          content="Explore our web development services including static websites, dynamic applications, e-commerce platforms, and more."
        />
      </Head>

      <div className="max-w-7xl mx-auto relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              Services
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a comprehensive range of web development services to help
            your business thrive in the digital world.
          </p>
        </motion.div>

        {/* Filter and Sort Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center mb-12 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-white/20"
        >
          <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === category.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                }`}
              >
                {category.name}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center">
            <span className="text-gray-600 mr-2 text-sm">Sort by:</span>
            <motion.select
              whileFocus={{ scale: 1.05 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </motion.select>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover="hover"
                className="bg-white rounded-2xl shadow-xl overflow-hidden relative group"
                layout
              >
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    POPULAR
                  </div>
                )}

                <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>

                <div className="p-6">
                  <div className="h-60 w-full mb-4 overflow-hidden rounded-lg">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-5">{service.description}</p>

                  <div className="flex items-center mb-6">
                    <div className="text-2xl font-bold text-blue-600">
                      ${service.price}
                    </div>
                    <div className="ml-4 text-sm text-gray-500">
                      Delivery: {service.time}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4 mb-5">
                    <h4 className="font-semibold text-gray-700 mb-3">
                      Features:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <motion.li
                          key={index}
                          className="flex items-center text-gray-600"
                          whileHover={{ x: 5 }}
                        >
                          <svg
                            className="w-5 h-5 text-green-500 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center mt-8">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-white border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors text-sm"
                    >
                      Learn More
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all text-sm font-medium shadow-md hover:shadow-lg"
                    >
                      Get Started
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-10 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Contact us for a free consultation to discuss your project
              requirements and get a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-blue-600 text-lg font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Get Free Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent border-2 border-white text-white text-lg font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                View Portfolio
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
      <style jsx global>{``}</style>
    </div>
  );
}
