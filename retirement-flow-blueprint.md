# PROJECT BLUEPRINT: Retirement Flow & Financial Purpose Mapper
## Goal: Build a high-resolution retirement transition prototype using Google Antigravity.

---

### 1. PROJECT VISION
A web-based diagnostic tool for retirees to discover their "Natural Capacity" (who they are beneath their job title) and map it to meaningful, sustainable, and financially appropriate "Second Acts."

---

### 2. THE 30-QUESTION DIAGNOSTIC ENGINE

#### Module 1: Identity & Childhood Instincts
1. What activity made hours disappear for you between ages 8 and 12?
2. In a library with every book in the world, which section do you walk to first?
3. What is the one thing your family has always trusted you to handle better than others?
4. Do you care more about *how* something works or *why* it matters?
5. In group games, were you the Rule-Maker, the Builder, or the Peacekeeper?

#### Module 2: The Energy Audit (Linear Scale 1-5)
6. Teaching someone a new concept.
7. Spending hours alone researching a niche topic.
8. Physical tinkering (repairing, building, gardening).
9. Organizing a large social event or gathering.
10. Making final, difficult decisions for a group.

#### Module 3: Flow State Detection
11. What topic could you present on for 20 minutes with zero preparation?
12. Describe a moment recently where you lost track of time entirely.
13. What is one thing others find "hard" that you find incredibly easy?
14. What do you currently do for others for free that is highly valuable?
15. Do you prefer problems with a clear "right answer" or "shades of grey"?

#### Module 4: Social & EQ Dynamics
16. Do you prefer 10 new meetings or 1 deep conversation?
17. Would you rather have the title of "The Boss" or the reputation of "The Expert"?
18. In conflict, do you lead with logic or empathy?
19. Do you enjoy being on stage or the person who enabled the stage?
20. Do you naturally find yourself introducing people who "should know each other"?

#### Module 5: Financial Intent & Resources
21. Is your goal to protect savings, generate income, or give back?
22. What is your monthly income goal? ($0, Coffee Money, Active Growth)
23. Are you willing to invest a small portion (2-5%) of savings into a new project?
24. If you lost $1,000 trying a new idea, would it be a disaster or a lesson?
25. Do you want to be paid for your time (hourly) or your results (projects)?

#### Module 6: Lifestyle & Logistics
26. How many hours a week do you want to dedicate to this "next thing"?
27. Do you want to work from home, locally, or while traveling?
28. How comfortable are you using new AI tools or digital platforms (1-10)?
29. Do you want a project with a "finish line" or a continuous purpose?
30. At age 90, what do you want to be remembered for?

---

### 3. ARCHETYPE LOGIC (THE BRAIN)
The system must categorize users into one of these four profiles:
- **THE SAGE (Scholar):** Motivated by mastery, research, and technical truth.
- **THE CATALYST (Nurturer):** Motivated by human growth, empathy, and team health.
- **THE ARTISAN (Builder):** Motivated by tangible results and physical/digital creation.
- **THE ARCHITECT (Strategist):** Motivated by systems, efficiency, and planning.

---

### 4. TECHNICAL ARCHITECTURE (ANTIGRAVITY SPEC)
- **Frontend:** React + Tailwind CSS.
- **UI Design:** Large fonts (min 18px), high contrast (Navy #0D2538, Gold #E6B333), Material 3 styling.
- **Intelligence:** Vertex AI / Gemini 1.5 Pro integration.
- **Configuration:** Use a hardcoded `APP_CONFIG` for API_KEY and MODEL_ID.

---

### 5. MISSION PROMPTS FOR AGENTS

#### Mission 1: Scaffolding (Frontend Agent)
"Read the blueprint. Scaffold a React project using Vite. Create a multi-step form logic that handles 30 questions. Use a progress bar at the top. Ensure the UI is optimized for seniors (large touch targets and high contrast)."

#### Mission 2: API Integration (System Agent)
"Set up an async service to call Gemini 1.5 Pro. Use the hardcoded API key in `src/config.js`. Create a System Prompt that forces the AI to output a structured JSON roadmap containing: Archetype Name, Summary of Strengths, 3 Specific Work/Hobby Paths, and a 30-Day Action Plan."

#### Mission 3: Result Display (Vibe Agent)
"Build the result screen. It must look like a professional, printable document. Hide the form once the AI returns the response. Add a 'Print This Roadmap' button."
