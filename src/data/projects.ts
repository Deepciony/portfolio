export type Project = {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
};

const github = "https://github.com/Deepciony";

// Add a project here and it shows up on the page.
export const projects: Project[] = [
  {
    title: "Sukorn Nonma",
    description: "ร้านหมูกระทะ/ชาบูเดลิเวอรี จัดชุด สั่ง จ่าย และติดตามออเดอร์",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Socket.IO"],
    links: [{ label: "Code", url: `${github}/sukorn-nonma` }],
  },
  {
    title: "Bunny Calculator",
    description: "เครื่องคิดเลขวิทยาศาสตร์ แปลงหน่วย แปลงสกุลเงิน และวาดกราฟ",
    tags: ["Next.js", "Java", "Spring Boot"],
    links: [
      { label: "Web", url: `${github}/bunny-calculator-web` },
      { label: "API", url: `${github}/bunny-calculator-api` },
    ],
  },
  {
    title: "Market Stall Booking",
    description: "จองแผงตลาดจากแผนผัง พร้อมระบบสมาชิก",
    tags: ["Next.js", "NextAuth", "Prisma"],
    links: [{ label: "Code", url: `${github}/market-stall-booking` }],
  },
  {
    title: "Student Transcript",
    description: "บันทึกรายวิชาและคำนวณ GPA",
    tags: ["Vue 3", "Vite", "json-server"],
    links: [{ label: "Code", url: `${github}/student-transcript` }],
  },
  {
    title: "Housing Price ML",
    description: "เทียบ Linear, Polynomial และ Neural Network ทำนายราคาบ้าน",
    tags: ["Python", "scikit-learn", "TensorFlow"],
    links: [{ label: "Code", url: `${github}/housing-price-ml` }],
  },
];
