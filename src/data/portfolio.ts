import { PortfolioData } from "../types";

export const portfolioData: PortfolioData = {
  name: "Cao Tran Quoc Hiep",
  title: { 
    en: "Fullstack Developer", 
    vi: "Lập trình viên Fullstack" 
  },
  bio: {
    en: "A Software Engineering graduate from Hanoi Open University with hands-on experience building fullstack web applications. I specialize in backend development with Node.js and ASP.NET Core, complemented by solid frontend skills in React. I am committed to writing clean, scalable code and delivering impactful software products that provide real value.",
    vi: "Tôi đã tốt nghiệp chuyên ngành Kỹ thuật phần mềm tại Đại học Mở Hà Nội, với kinh nghiệm thực tế trong việc xây dựng các ứng dụng web toàn diện. Tôi chuyên sâu về phát triển backend với Node.js và ASP.NET Core, kết hợp cùng kỹ năng frontend vững chắc với React. Mục tiêu của tôi là viết code sạch, tối ưu và tạo ra những sản phẩm phần mềm mang lại giá trị thực tiễn cao."
  },
  avatar: "",
  resumeUrl: "/resume.pdf",
  personal: {
    dob: "",
    hometown: { en: "", vi: "" },
    currentLocation: { en: "", vi: "" },
    gender: { en: "Male", vi: "Nam" },
    phone: "0384922582",
    email: "quochiep811204@gmail.com"
  },
  contact: {
    email: "quochiep811204@gmail.com",
    github: "https://github.com/qhiep2004",
    facebook: "https://www.facebook.com/hiep.quoc.3557",
    phone: "0384922582",
  },
  education: {
    id: "edu-1",
    university: { 
      en: "Hanoi Open University", 
      vi: "Đại học Mở Hà Nội" 
    },
    major: { 
      en: "Software Engineering", 
      vi: "Kỹ thuật phần mềm" 
    },
    year: "2022 - 2026",
    gpa: "",
    graduationProject: {
      en: "Library Management System using Node.js and MySQL",
      vi: "Hệ thống quản lý thư viện sử dụng Node.js và MySQL"
    },
    coursework: ["Data Structures & Algorithms", "Database Management", "Software Engineering", "Web Development"],
  },
  skills: [
    { name: "JavaScript", category: "Language" },
    { name: "Java", category: "Language" },
    { name: "C#", category: "Language" },
    { name: "HTML/CSS", category: "Frontend" },
    { name: "ReactJs", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "ASP.NET Core MVC", category: "Backend" },
    { name: "RESTful API", category: "Backend" },
    { name: "JWT Auth", category: "Backend" },
    { name: "MySQL", category: "Database" },
    { name: "SQL Server", category: "Database" },
    { name: "Sequelize ORM", category: "Database" },
    { name: "Git", category: "Tools" },
    { name: "OOP", category: "Tools" },
    { name: "Socket.IO", category: "Tools" },
  ],
  projects: [
    {
      id: "project-1",
      title: { en: "Coffee Shop Management Website", vi: "Website Quản Lý Quán Cà Phê" },
      role: { en: "Full-stack Developer", vi: "Lập trình viên Full-stack" },
      date: "03/2025 - 05/2025",
      teamSize: 3,
      description: {
        en: "A web-based coffee shop management system supporting daily business operations. Helps administrators manage employees, inventory, products, invoices, and purchase orders.",
        vi: "Hệ thống quản lý quán cà phê trên nền web hỗ trợ vận hành hàng ngày. Giúp quản trị viên quản lý nhân viên, kho hàng, sản phẩm, hóa đơn và đơn nhập hàng."
      },
      responsibilities: {
        en: [
          "Designed and developed the Admin module",
          "Implemented employee, raw material, and product management",
          "Built invoice, sales, and inventory tracking features",
          "Participated in database design and system logic",
          "Integrated front-end and back-end with team members"
        ],
        vi: [
          "Thiết kế và phát triển module Admin",
          "Cài đặt tính năng quản lý nhân viên, nguyên liệu, sản phẩm",
          "Xây dựng tính năng hóa đơn, bán hàng và theo dõi tồn kho",
          "Tham gia thiết kế cơ sở dữ liệu và logic hệ thống",
          "Tích hợp front-end và back-end cùng các thành viên"
        ]
      },
      techStack: ["ASP.NET Core MVC", "C#", "SQL Server", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/Nguyen-Thiet-Do-Tw1/QuanLyCafe",
      liveUrl: null,
    },
    {
      id: "project-2",
      title: { en: "Library Management System", vi: "Hệ Thống Quản Lý Thư Viện" },
      role: { en: "Back-end Developer", vi: "Lập trình viên Back-end" },
      date: "08/2025 - 11/2025",
      teamSize: 3,
      description: {
        en: "System for managing books, borrowing/returning, user accounts, and search. Digitalizes library operations and reduces manual tasks.",
        vi: "Hệ thống quản lý sách, mượn/trả tài liệu, tài khoản người dùng và tìm kiếm. Số hóa quy trình quản lý thư viện, giảm thiểu công việc thủ công."
      },
      responsibilities: {
        en: [
          "Designed and developed the full RESTful API system",
          "Designed and implemented MySQL database structure",
          "Built book management, user management, borrow/return, and role-based access control",
          "Implemented JWT authentication and authorization",
          "Optimized queries for performance and stability",
          "Collaborated with front-end team for API integration"
        ],
        vi: [
          "Thiết kế và phát triển toàn bộ hệ thống RESTful API",
          "Thiết kế và triển khai cấu trúc cơ sở dữ liệu MySQL",
          "Xây dựng quản lý sách, người dùng, mượn/trả và phân quyền",
          "Cài đặt xác thực và phân quyền bằng JWT",
          "Tối ưu truy vấn để đảm bảo hiệu năng hệ thống",
          "Phối hợp với team front-end để tích hợp API"
        ]
      },
      techStack: ["Node.js", "Express.js", "MySQL", "Sequelize ORM", "JWT", "Socket.IO"],
      githubUrl: "https://github.com/Nguyen-Thiet-Do/KLTN-2025/tree/be",
      liveUrl: "https://booktechv3.netlify.app",
    },
  ],
  experience: [],
};
