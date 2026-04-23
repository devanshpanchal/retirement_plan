export const questions = [
  // Module 1: Identity & Childhood Instincts
  {
    id: 1,
    module: "Identity & Childhood Instincts",
    text: "What activity made hours disappear for you between ages 8 and 12?",
    type: "text",
    placeholder: "e.g., Reading adventure books, Building LEGO, Playing chess..."
  },
  {
    id: 2,
    module: "Identity & Childhood Instincts",
    text: "In a library with every book in the world, which section do you walk to first?",
    type: "text",
    placeholder: "e.g., Science, Biography, Mystery, Arts..."
  },
  {
    id: 3,
    module: "Identity & Childhood Instincts",
    text: "What is the one thing your family has always trusted you to handle better than others?",
    type: "text",
    placeholder: "e.g., Solving conflicts, Organizing trips, fixing things..."
  },
  {
    id: 4,
    module: "Identity & Childhood Instincts",
    text: "Do you care more about *how* something works or *why* it matters?",
    type: "radio",
    options: ["How it works", "Why it matters"]
  },
  {
    id: 5,
    module: "Identity & Childhood Instincts",
    text: "In group games, were you the Rule-Maker, the Builder, or the Peacekeeper?",
    type: "radio",
    options: ["Rule-Maker", "Builder", "Peacekeeper"]
  },

  // Module 2: The Energy Audit (Linear Scale 1-5)
  {
    id: 6,
    module: "The Energy Audit",
    text: "How much energy does Teaching someone a new concept give you?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Drains me", "Energizes me"]
  },
  {
    id: 7,
    module: "The Energy Audit",
    text: "How much energy does Spending hours alone researching a niche topic give you?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Drains me", "Energizes me"]
  },
  {
    id: 8,
    module: "The Energy Audit",
    text: "How much energy does Physical tinkering (repairing, building, gardening) give you?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Drains me", "Energizes me"]
  },
  {
    id: 9,
    module: "The Energy Audit",
    text: "How much energy does Organizing a large social event or gathering give you?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Drains me", "Energizes me"]
  },
  {
    id: 10,
    module: "The Energy Audit",
    text: "How much energy does Making final, difficult decisions for a group give you?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Drains me", "Energizes me"]
  },

  // Module 3: Flow State Detection
  {
    id: 11,
    module: "Flow State Detection",
    text: "What topic could you present on for 20 minutes with zero preparation?",
    type: "text",
    placeholder: "e.g., Ancient history, Baking, Stock market..."
  },
  {
    id: 12,
    module: "Flow State Detection",
    text: "Describe a moment recently where you lost track of time entirely.",
    type: "textarea",
    placeholder: "What were you doing? How did it feel?"
  },
  {
    id: 13,
    module: "Flow State Detection",
    text: "What is one thing others find 'hard' that you find incredibly easy?",
    type: "text",
    placeholder: "e.g., Understanding spreadsheets, Public speaking..."
  },
  {
    id: 14,
    module: "Flow State Detection",
    text: "What do you currently do for others for free that is highly valuable?",
    type: "text",
    placeholder: "e.g., Tech support, Gardening advice, Listening..."
  },
  {
    id: 15,
    module: "Flow State Detection",
    text: "Do you prefer problems with a clear 'right answer' or 'shades of grey'?",
    type: "radio",
    options: ["Clear right answer", "Shades of grey"]
  },

  // Module 4: Social & EQ Dynamics
  {
    id: 16,
    module: "Social & EQ Dynamics",
    text: "Do you prefer 10 new meetings or 1 deep conversation?",
    type: "radio",
    options: ["10 new meetings", "1 deep conversation"]
  },
  {
    id: 17,
    module: "Social & EQ Dynamics",
    text: "Would you rather have the title of 'The Boss' or the reputation of 'The Expert'?",
    type: "radio",
    options: ["The Boss", "The Expert"]
  },
  {
    id: 18,
    module: "Social & EQ Dynamics",
    text: "In conflict, do you lead with logic or empathy?",
    type: "radio",
    options: ["Logic", "Empathy"]
  },
  {
    id: 19,
    module: "Social & EQ Dynamics",
    text: "Do you enjoy being on stage or the person who enabled the stage?",
    type: "radio",
    options: ["On stage", "The enabler"]
  },
  {
    id: 20,
    module: "Social & EQ Dynamics",
    text: "Do you naturally find yourself introducing people who 'should know each other'?",
    type: "radio",
    options: ["Yes, often", "No, not really"]
  },

  // Module 5: Financial Intent & Resources
  {
    id: 21,
    module: "Financial Intent & Resources",
    text: "Is your goal to protect savings, generate income, or give back?",
    type: "radio",
    options: ["Protect savings", "Generate income", "Give back"]
  },
  {
    id: 22,
    module: "Financial Intent & Resources",
    text: "What is your monthly income goal?",
    type: "radio",
    options: ["$0 (Purely impact)", "Coffee Money", "Active Growth"]
  },
  {
    id: 23,
    module: "Financial Intent & Resources",
    text: "Are you willing to invest a small portion (2-5%) of savings into a new project?",
    type: "radio",
    options: ["Yes", "No", "Maybe"]
  },
  {
    id: 24,
    module: "Financial Intent & Resources",
    text: "If you lost $1,000 trying a new idea, would it be a disaster or a lesson?",
    type: "radio",
    options: ["Disaster", "Lesson"]
  },
  {
    id: 25,
    module: "Financial Intent & Resources",
    text: "Do you want to be paid for your time (hourly) or your results (projects)?",
    type: "radio",
    options: ["Pay per hour", "Pay per result"]
  },

  // Module 6: Lifestyle & Logistics
  {
    id: 26,
    module: "Lifestyle & Logistics",
    text: "How many hours a week do you want to dedicate to this 'next thing'?",
    type: "radio",
    options: ["1-5 hours", "5-15 hours", "15-30 hours", "30+ hours"]
  },
  {
    id: 27,
    module: "Lifestyle & Logistics",
    text: "Do you want to work from home, locally, or while traveling?",
    type: "radio",
    options: ["From home", "Locally", "While traveling"]
  },
  {
    id: 28,
    module: "Lifestyle & Logistics",
    text: "How comfortable are you using new AI tools or digital platforms (1-10)?",
    type: "scale",
    min: 1,
    max: 10,
    labels: ["Not comfortable", "Expert"]
  },
  {
    id: 29,
    module: "Lifestyle & Logistics",
    text: "Do you want a project with a 'finish line' or a continuous purpose?",
    type: "radio",
    options: ["Finish line", "Continuous purpose"]
  },
  {
    id: 30,
    module: "Lifestyle & Logistics",
    text: "At age 90, what do you want to be remembered for?",
    type: "textarea",
    placeholder: "Your legacy in a few sentences..."
  },

  // Module 7: Fitness & Vitality
  {
    id: 31,
    module: "Fitness & Vitality",
    text: "How many days a week are you currently physically active (30+ mins)?",
    type: "radio",
    options: ["0-1 days", "2-3 days", "4-5 days", "Every day!"]
  },
  {
    id: 32,
    module: "Fitness & Vitality",
    text: "Which of these best describes your physical goal for this 'Second Act'?",
    type: "radio",
    options: ["Pain management", "Maintaining independence", "Building strength/stamina", "Competitive athletics"]
  },
  {
    id: 33,
    module: "Fitness & Vitality",
    text: "What is your favorite way to move your body?",
    type: "text",
    placeholder: "e.g., Swimming, Walking, Yoga, Dancing..."
  },
  {
    id: 34,
    module: "Fitness & Vitality",
    text: "On a scale of 1-10, how much does your physical health currently limit your ambitions?",
    type: "scale",
    min: 1,
    max: 10,
    labels: ["Limits me a lot", "Not at all"]
  },
  {
    id: 35,
    module: "Fitness & Vitality",
    text: "Do you prefer solo exercise or group/social physical activities?",
    type: "radio",
    options: ["Solo", "Group/Social", "A bit of both"]
  }
];
