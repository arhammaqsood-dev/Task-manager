import { useState } from "react";

function App() {
  const [currentStep, setCurrentStep] = useState(1);

  const tasks = [
    {
      id: 1,
      title: "Number Guess Karo",
      description:
        "1 se 20 ke darmiyan koi number guess karo aur dekho tumhara guess sahi hai ya nahi.",
    },
    {
      id: 2,
      title: "Quiz Khelo ",
      description:
        "Ek interesting question ka answer do aur check karo tumhara answer correct hai ya nahi.",
    },
    {
      id: 3,
      title: "Mood Change Karo",
      description:
        "Apna favorite mood select karo aur screen ka vibe change karo.",
    },
  ];

  // Next: 1 → 2 → 3 → 1
  const nextTask = () => {
    setCurrentStep((prev) => (prev === 3 ? 1 : prev + 1));
  };

  // Previous: 1 → 3 → 2 → 1
  const previousTask = () => {
    setCurrentStep((prev) => (prev === 1 ? 3 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">

        {/* Steps */}
        <div className="flex justify-center items-center gap-10 mb-10">
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => setCurrentStep(task.id)}
              className={`text-2xl font-bold transition-all ${
                currentStep === task.id
                  ? "text-blue-500 scale-125"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {task.id}.
            </button>
          ))}
        </div>

        {/* Task Content */}
        <div className="border border-gray-200 rounded-xl p-10 min-h-[220px] flex flex-col justify-center items-center text-center">

          <h1 className="text-3xl font-bold text-gray-800 mb-5">
            {tasks[currentStep - 1].title}
          </h1>

          <p className="text-gray-500 text-lg max-w-xl leading-relaxed">
            {tasks[currentStep - 1].description}
          </p>

        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">

          <button
            onClick={previousTask}
            className="text-gray-600 font-medium text-lg hover:text-black transition"
          >
            ← Previous
          </button>

          <span className="text-gray-400 text-sm">
            {currentStep} / {tasks.length}
          </span>

          <button
            onClick={nextTask}
            className="text-blue-500 font-medium text-lg hover:text-blue-700 transition"
          >
            Next →
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;