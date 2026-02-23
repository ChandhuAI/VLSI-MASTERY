export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What does VLSI stand for?",
    options: [
      "Very Large Scale Integration",
      "Very Low Scale Integration",
      "Virtual Logic System Integration",
      "Variable Logic System Interface"
    ],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Which material is most commonly used as a semiconductor in VLSI?",
    options: ["Copper", "Silicon", "Gold", "Aluminum"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "In a CMOS inverter, which transistor is used as the pull-up network?",
    options: ["NMOS", "PMOS", "BJT", "JFET"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What is the main advantage of CMOS technology?",
    options: [
      "High speed only",
      "High power consumption",
      "Low static power dissipation",
      "Large size"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Which hardware description language is commonly used in VLSI design?",
    options: ["Python", "C++", "Verilog", "Java"],
    correctAnswer: 2
  }
];

export const VLSI_ROADMAP = [
  { title: "Fundamentals", description: "Digital Electronics, Network Theory, Semiconductor Physics." },
  { title: "CMOS Design", description: "MOSFET physics, CMOS Inverter, Combinational & Sequential circuits." },
  { title: "HDL Programming", description: "Verilog or VHDL for RTL coding and simulation." },
  { title: "Synthesis & Timing", description: "Logic Synthesis, Static Timing Analysis (STA)." },
  { title: "Physical Design", description: "Floorplanning, Placement, Routing, and GDSII generation." }
];

export const REQUIRED_SKILLS = [
  "Digital Logic Design",
  "Semiconductor Device Physics",
  "Verilog/SystemVerilog",
  "Static Timing Analysis",
  "Scripting (Tcl/Python/Perl)",
  "EDA Tools (Cadence/Synopsis/Mentor)"
];
