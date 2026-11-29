import tripfulImage from "../assets/tripful.png";
import inventoryImage from "../assets/inventorymanagement.jpg";
export const projects = [
  {
    id: 1,
    title: "Tripful – Travel Agency Website",
    category: "Frontend Development",
    description:
      "A travel agency website designed to present travel destinations and provide visitors with an engaging browsing experience.",
    technologies: ["React", "JavaScript", "CSS"],
     highlights: [
    "Responsive user interface",
    "Destination browsing",
    "Travel booking functionality",
    "Reusable React components",
  ],
    status: "completed",
    showInPortfolio: true,
    image: tripfulImage,
    liveUrl: "",
    githubUrl: "https://github.com/Mena-M16/Tripful-Travel-Agency-Website",
  },
  {
    id: 2,
    title: "Inventory Management System",
    category: "Full-Stack Development",
    description:
      "A Java-based inventory management application for managing products, tracking stock, and organizing inventory operations through a database-driven system.",
     technologies: ["Java", "Java Swing", "JDBC", "MySQL", "Maven"],
  highlights: [
    "Product CRUD operations",
    "Database integration",
    "User authentication",
    "Role-based access",
    "Inventory dashboard",
    "Stock tracking",
    "Search and filtering",
  ],
    status: "completed",
    showInPortfolio: true,
    image: inventoryImage,
    liveUrl: "",
    githubUrl: "https://github.com/Mena-M16/Inventory-Management-System",
  },
  {
    id: 3,
    title: "E-commerce Platform with Admin Dashboard",
    category: "Full-Stack Development",
    description:
      "A planned e-commerce application with product management, shopping features, and an administrative dashboard.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    status: "planned",
    showInPortfolio: false,
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: 4,
    title: "WeatherWise – Full-Stack Weather Dashboard",
    category: "Full-Stack Development",
    description:
      "A planned weather dashboard for searching locations and displaying weather information with loading and error states.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    status: "planned",
    showInPortfolio: false,
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: 5,
    title: "AI-Powered Customer Support System",
    category: "AI & Full-Stack Development",
    description:
      "A planned customer support application that uses AI to help answer customer questions and support service teams.",
    technologies: ["React", "Node.js", "AI API", "Database"],
    status: "planned",
    showInPortfolio: false,
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
];
