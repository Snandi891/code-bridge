import { useState, useEffect } from "react";
import Head from "next/head";
import { motion, AnimatePresence } from "framer-motion";

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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
      price: 1499,
      time: "3-5 days",
      category: "website",
      imageUrl:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      gradient: "bg-gradient-to-r from-blue-500 to-cyan-500",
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
      price: 5299,
      time: "2-3 weeks",
      category: "website",
      imageUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: false,
      gradient: "bg-gradient-to-r from-purple-500 to-fuchsia-500",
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
      price: 4499,
      time: "4-6 weeks",
      category: "webapp",
      imageUrl:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      gradient: "bg-gradient-to-r from-green-500 to-emerald-500",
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
      price: 1999,
      time: "6-8 weeks",
      category: "webapp",
      imageUrl:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: false,
      gradient: "bg-gradient-to-r from-red-500 to-orange-500",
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
      price: 1999,
      time: "8-12 weeks",
      category: "mobile",
      imageUrl:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      gradient: "bg-gradient-to-r from-indigo-500 to-blue-500",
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
      gradient: "bg-gradient-to-r from-amber-500 to-yellow-500",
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
      gradient: "bg-gradient-to-r from-pink-500 to-rose-500",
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
      price: 899,
      time: "Ongoing",
      category: "maintenance",
      imageUrl:
        "https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
      popular: true,
      gradient: "bg-gradient-to-r from-gray-500 to-slate-500",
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

  // Animation variants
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
      scale: 1.03,
      y: -10,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const buttonHover = {
    scale: 1.05,
    backgroundPosition: "100% 0",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  };

  const buttonTap = {
    scale: 0.95,
  };

  // Loading animation
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4"
          ></motion.div>
          <h2 className="text-2xl font-bold text-gray-800">Loading Services</h2>
          <p className="text-gray-600 mt-2">
            Preparing something amazing for you
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-blue-200 opacity-20"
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
            className="absolute rounded-lg bg-purple-200 opacity-20"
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

        {/* Animated gradient blobs */}
        <motion.div
          className="absolute top-10% left-10% w-80 h-80 rounded-full bg-gradient-to-r from-blue-300 to-cyan-300 opacity-20 blur-3xl"
          animate={{
            x: [0, 40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute bottom-10% right-10% w-96 h-96 rounded-full bg-gradient-to-r from-purple-300 to-pink-300 opacity-20 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
        />
      </div>

      <Head>
        <title>Premium Services | World-Class Web Development Solutions</title>
        <meta
          name="description"
          content="Explore our premium web development services including static websites, dynamic applications, e-commerce platforms, and more."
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
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mx-auto shadow-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Premium Services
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
          className="flex flex-col md:flex-row justify-between items-center mb-12 p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20"
        >
          <div className="flex flex-wrap gap-2 mb-4 md:mb-0 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === category.id
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-50 shadow-md border border-gray-200"
                }`}
              >
                {category.name}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center bg-white rounded-lg p-1 shadow-md">
            <span className="text-gray-600 mr-2 text-sm font-medium pl-2">
              Sort by:
            </span>
            <motion.select
              whileFocus={{ scale: 1.02 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-transparent"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover="hover"
                className="bg-white rounded-2xl shadow-xl overflow-hidden relative group flex flex-col h-full border border-gray-100"
                layout
              >
                {service.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <motion.span
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500 }}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      POPULAR
                    </motion.span>
                  </div>
                )}

                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <motion.img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 ${service.gradient}`}
                  ></div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                      ₹{service.price}
                    </div>
                    <div className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 inline mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {service.time}
                    </div>
                  </div>

                  <div className="mb-5">
                    <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 text-blue-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      Key Features:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <motion.li
                          key={index}
                          className="flex items-center text-gray-600 text-sm"
                          whileHover={{ x: 5 }}
                        >
                          <svg
                            className="w-4 h-4 text-green-500 mr-2 flex-shrink-0"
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

                  <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
                    <motion.button
                      whileHover={buttonHover}
                      whileTap={buttonTap}
                      className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Details
                    </motion.button>
                    <motion.button
                      whileHover={buttonHover}
                      whileTap={buttonTap}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all text-sm font-medium shadow-md hover:shadow-lg flex items-center"
                      style={{
                        backgroundSize: "200% auto",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      Get Started
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {services.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-12"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-16 mx-auto text-gray-400 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No services found
              </h3>
              <p className="text-gray-500">
                Try selecting a different filter category
              </p>
            </div>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-white relative overflow-hidden shadow-xl"
        >
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 right-0 -mt-16 mr-20">
            <motion.div
              className="bg-white opacity-10 w-32 h-32 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 8, repeat: Infinity }}
            ></motion.div>
          </div>
          <div className="absolute bottom-0 left-0 -mb-16 ml-20">
            <motion.div
              className="bg-white opacity-10 w-40 h-40 rounded-full"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 10, repeat: Infinity }}
            ></motion.div>
          </div>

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
                whileHover={{
                  scale: 1.05,
                  backgroundPosition: "100% 0",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-blue-600 text-lg font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-lg flex items-center justify-center"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #ffffff 50%, #f3f4f6 50%)",
                  backgroundSize: "200% 100%",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Get Free Consultation
              </motion.button>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255,255,255,1)",
                  color: "#2563eb",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-transparent border-2 border-white text-white text-lg font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                View Portfolio
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
