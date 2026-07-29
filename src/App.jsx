import "./index.css";
import profilePic from "./assets/profile.jpg";

function App() {
  const projects = [
    "Tic Tac Toe Game",
    "Gigsta Recreate",
    "Doggo Fetch",
    "JavaScript Quiz",
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git & GitHub",
  ];

  return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex justify-center items-center p-5">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-2xl w-full">
        
        {/* Profile Section */}
        <div className="text-center">
          <img
            src={profilePic}
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-200"
          />

          <h1 className="text-3xl font-extrabold mt-4 text-gray-700">
            Michael Sylvester
          </h1>

          <p className="text-purple-600 text-lg font-medium">
            Fullstack Web Developer
          </p>

          <a
            href="https://github.com/MichaelKing-Syl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Visit GitHub
            </button>
          </a>
        </div>
         
        <div className="mt-8">
           <h2 className="text-xl font-semibold mb-4 text-blue-700">
              Projects
            </h2>

        <div className="grid grid-cols-2 gap-4">
    
         <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-4 rounded-lg shadow-md hover:scale-105 transition duration-300">
            <h3 className="font-bold">Tic Tac Toe Game</h3>
            <p className="text-sm mt-2">
              A fun two-player game built with JavaScript and React.
            </p>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-lg shadow-md hover:scale-105 transition duration-300">
            <h3 className="font-bold">Gigsta Recreate</h3>
            <p className="text-sm mt-2">
              A recreation of the Gigsta website interface using modern web technologies.
            </p>
         </div>

         <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-lg shadow-md hover:scale-105 transition duration-300">
            <h3 className="font-bold">Doggo Fetch</h3>
            <p className="text-sm mt-2">
              A dog image fetching application powered by an external API.
            </p>
         </div>

         <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-lg shadow-md hover:scale-105 transition duration-300">
            <h3 className="font-bold">JavaScript Quiz</h3>
            <p className="text-sm mt-2">
              An interactive quiz application that tracks scores and user progress.
           </p>
         </div>

  </div>
</div>

        <div className="mt-8">
  <h2 className="text-xl font-semibold mb-3 text-purple-700">
    Skills
  </h2>

  <div className="grid grid-cols-2 gap-3">
    {skills.map((skill, index) => (
      <div
        key={index}
        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-2 rounded-lg shadow-md hover:scale-105 transition duration-300"
      >
        {skill}
      </div>
    ))}
  </div>
</div>
      </div>
    </div>
  );
}

export default App;