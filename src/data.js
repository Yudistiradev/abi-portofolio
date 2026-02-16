import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/kotlin.png";
import Tools13 from "/assets/tools/firebase.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools16 from "/assets/tools/ts.png";
import Tools17 from "/assets/tools/php.png";
import Tools18 from "/assets/tools/vite.png";
import Tools19 from "/assets/tools/mysql.png";


export const listTools = [
  { id: 1, nama: "HTML", ket: "Markup Language", gambar: "/assets/tools/html.png" },
  { id: 2, nama: "CSS", ket: "Styling Language", gambar: "/assets/tools/css.png" },
  { id: 3, nama: "JavaScript", ket: "Programming Language", gambar: "/assets/tools/js.png" },
  { id: 4, nama: "PHP", ket: "Backend Development", gambar: "/assets/tools/php.png" },
  { id: 5, nama: "SQL", ket: "Database Management", gambar: "/assets/tools/mysql.png" },
  { id: 6, nama: "Blender", ket: "3D Modeling & Animation", gambar: "/assets/tools/blender.png" },
  { id: 7, nama: "Adobe After Effects", ket: "Visual Effects & Motion Graphics", gambar: "/assets/tools/after.png" },
  { id: 8, nama: "Adobe Photoshop", ket: "Image Editing", gambar: "/assets/tools/ps.png" },
  { id: 9, nama: "Adobe Illustrator", ket: "Vector Design", gambar: "/assets/tools/ai.png" },
  { id: 10, nama: "CorelDRAW", ket: "Graphic Design", gambar: "/assets/tools/corel.png" },
  { id: 11, nama: "Python", ket: "Programming Language", gambar: "/assets/tools/py.png" },
  { id: 12, nama: "Adobe Premiere Pro", ket: "Video Editing", gambar: "/assets/tools/primer.png" }
];



import Proyek1 from "/assets/proyek/proyek1.jpg";
import Proyek2 from "/assets/proyek/proyek2.jpg";
import Proyek3 from "/assets/proyek/proyek3.jpg";
import Proyek4 from "/assets/proyek/proyek4.jpg";
import Proyek5 from "/assets/proyek/proyek5.jpg";
import Proyek6 from "/assets/proyek/proyek6.jpg";

export const listProyek = [
  // 🎬 ANIMATION (1)
  {
    id: 1,
    title: "Silent Classroom",
    category: "Animation",
    subtitle: "Cinematic 3D Short Scene",
    fullDescription:
      "A cinematic 3D short scene created in Blender exploring solitude inside a quiet classroom environment with realistic lighting and cloth simulation.",
    image: Proyek1,
    url: "https://www.instagram.com/reel/DUsoerHkv91",
    type: "instagram",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
  },

  // 🎨 DESIGN (1)
  {
    id: 2,
    title: "Brand Identity Design",
    category: "Design",
    subtitle: "Modern Logo & Visual Identity",
    fullDescription:
      "A complete brand identity design including logo creation, typography system, and modern visual assets designed using Adobe Illustrator and Photoshop.",
    image: Proyek2,
    url: "https://www.instagram.com/",
    type: "instagram",
    borderColor: "#EC4899",
    gradient: "linear-gradient(145deg, #EC4899, #000)",
  },

  // 💻 WEB (3)
  {
    id: 3,
    title: "Company Profile Website",
    category: "Web Development",
    subtitle: "Responsive Business Website",
    fullDescription:
      "A responsive company profile website built using HTML, CSS, JavaScript, and PHP with database integration.",
    image: Proyek3,
    url: "https://github.com/username/company-profile",
    type: "github",
    borderColor: "#10B981",
    gradient: "linear-gradient(145deg, #10B981, #000)",
  },

  {
    id: 4,
    title: "Portfolio Website",
    category: "Web Development",
    subtitle: "Modern Interactive Portfolio",
    fullDescription:
      "A modern interactive portfolio built using React and Tailwind CSS featuring smooth animations and responsive layout.",
    image: Proyek4,
    url: "https://github.com/username/portfolio",
    type: "github",
    borderColor: "#6366F1",
    gradient: "linear-gradient(145deg, #6366F1, #000)",
  },

  {
    id: 5,
    title: "Hotel Reservation System",
    category: "Web Development",
    subtitle: "Fullstack Web Application",
    fullDescription:
      "A hotel reservation web application built with PHP and MySQL including admin dashboard and booking management system.",
    image: Proyek5,
    url: "https://github.com/username/hotel-system",
    type: "github",
    borderColor: "#F59E0B",
    gradient: "linear-gradient(145deg, #F59E0B, #000)",
  },

  {
    id: 6,
    title: "Hotel Reservation System",
    category: "Web Development",
    subtitle: "Fullstack Web Application",
    fullDescription:
      "A hotel reservation web application built with PHP and MySQL including admin dashboard and booking management system.",
    image: Proyek5,
    url: "https://github.com/username/hotel-system",
    type: "github",
    borderColor: "#78f50b",
    gradient: "linear-gradient(145deg, #6df50b, #000)",
  },
];
