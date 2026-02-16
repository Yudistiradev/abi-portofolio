import { useState, useEffect } from "react";
import ProfileCard from "./components/ProfileCard/ProfileCard";
import ShinyText from "./components/ShinyText/ShinyText";
import BlurText from "./components/BlurText/BlurText";
import Lanyard from "./components/Lanyard/Lanyard";
import { listTools, listProyek } from "./data";
import ChromaGrid from "./components/ChromaGrid/ChromaGrid";
import ProjectModal from "./components/ProjectModal/ProjectModal";
import Aurora from "./components/Aurora/Aurora";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <Aurora
          colorStops={["#577870", "#1F97A6", "#127B99"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>

      <main className="max-w-7xl mx-auto px-6 text-white">

        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-10 pt-20 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6">
              <ShinyText text="Hi I'm Muhammad Abi Yudistira" />
            </h1>

           <BlurText
            text="3D Animator, Visual Effects Editor, Graphic Designer, and Junior Programmer passionate about building creative and high-performance digital experiences."
            delay={150}
            animateBy="words"
            direction="top"
            className=" mb-6"
            />

            <a
              href="./assets/CV.pdf"
              download
              className="inline-block px-6 py-3 rounded-full bg-zinc-800 border border-zinc-600"
            >
              Download CV
            </a>
          </div>

          <ProfileCard
            name="Muhammad Abi Yudistira"
            title="3D Animator & Visual Effect Editor"
            handle="ryzen4ss"
            status="Online"
            contactText="Contact Me"
            avatarUrl="./assets/abi1.png"
            showUserInfo
          />
        </section>

        {/* TOOLS */}
        <section className="mt-32">
          <h2 className="text-4xl font-bold mb-10">Tools & Technologies</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listTools.map((tool) => (
              <div
                key={tool.id}
                className="flex gap-4 p-4 bg-zinc-900 border border-zinc-700 rounded-xl"
              >
                <img src={tool.gambar} className="w-14 h-14" />
                <div>
                  <h3 className="font-semibold">{tool.nama}</h3>
                  <p className="text-sm text-gray-400">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECT */}
        <section className="mt-32">
          <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>

          <ChromaGrid
            items={listProyek}
            onItemClick={setSelectedProject}
            radius={500}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </section>
      </main>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </>
  );
}

export default App;
