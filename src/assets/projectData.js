import ride from "./ridewithus.png"
import tiffin from "./tiffinbites.png"
import logistics from "./logistics.png"
import quiz from "./quiz.png"

const projectData = [
  {
    title: "RideWithUs - Ride Booking System",
    image: ride,
    description:
      "Developed a full-stack ride booking application that manages customers and drivers efficiently. Implemented features like user registration, vehicle management, ride booking, and location handling. Designed REST APIs using Spring Boot and tested endpoints using Postman to ensure smooth communication between services.",
    tech: "Java, Spring Boot, PostgreSQL, Postman",
    github: "https://github.com/your-ridewithus-repo"
  },
  {
    title: "Online Tiffin Ordering Web Application",
    image: tiffin,
    description:
      "Built a responsive web application that allows users to browse menus and place tiffin orders online. Focused on creating a clean and user-friendly interface with smooth navigation, dynamic content rendering, and interactive UI elements using modern frontend technologies.",
    tech: "HTML, CSS, JavaScript",
    github: "https://github.com/your-tiffin-repo"
  },
  {
    title: "Logistics Management System",
    image: logistics,
    description:
      "Developed a backend-driven logistics management system to handle shipment tracking, order processing, and delivery status updates. Designed RESTful APIs using Spring Boot and integrated PostgreSQL for efficient data storage. Used Postman for API testing and validation.",
    tech: "Java, Spring Boot, PostgreSQL, Postman",
    github: "https://github.com/your-logistics-repo"
  },
  {
    title: "Quiz Application (Microservices Architecture)",
    image: quiz,
    description:
      "Designed and developed a scalable quiz application using microservices architecture. Implemented separate services for question management, quiz generation, and service discovery using Spring Boot. Integrated Eureka Server for service registration and load balancing, ensuring modular and maintainable system design.",
    tech: "Java, Spring Boot, Microservices, Eureka, PostgreSQL",
    github: "https://github.com/your-quiz-repo"
  }
]

export default projectData;