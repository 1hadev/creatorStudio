# Overview
This is a full‑stack web application that helps teachers structure raw chapter content into organized, interactive lessons. With a clean dashboard, click‑through course cards, and a fully interactive chapter viewer, educators can preview and test assessments, slides, and multimedia materials in one place.


# Tech Stack
1. Frontend - React(Vite Based) , CSS and CSS Modules
2. Backend - Flask(Python)
3. Data - Local JSON File ( in /backend/data)
4. Design - Custom Dark theme, Inspired by Codedex typgraphy and design elements due to feature matchings, and layouting like moodle/canvas 

# Key Features Explanations
1. 
![alt text](image.png)
Header and Hero Element -- A simple layout , with hero div text x,y based transformations to give a animating feel for adding more dynamic features to the site 
---
2. 
![alt text](image-1.png)
2.1. Course Card with General Studies (Our course in the database) and some dummy generated course divs for visual satisfaction.
2.2. Comes with a open button which leads to our main content/details page. 
---
3.
 ![alt text](image-2.png)
3.1. A simple layout with a sidebar for navigation with dynamic feature added, such as state changes when buttons of div can be clicked to toggle the content of the content-div in the page

3.2 The objective is a fixed element, and the sidebar is a sticky element

3.3. The back to courses button changes the view state of the site, and lead us to parsing of the home page. 

3.4 Nav Bar can be collapsed/exposed (another dynamic feature added using react state)
---

# AI Integrity
The home page design was primarily done by myself, by taking inspiration from codedexs' learning platform as shown below: 
![alt text](image-3.png)

and later the  rest CSS3 & other elements was generated using codedex(gpt mini 04), and gemini 3 to match the vibe of my past color patterns.

# Back-End
-- Backend only consists of one single request handler i.e. GET handler which returns all data in the chapter5.json file to the frontEnd upon fetch request. 

-- The backend is built using Flask, and it serves the structured chapter data stored in a local JSON file. The endpoint is designed to be simple and efficient, ensuring that the frontend can easily retrieve the necessary information to display in the dashboard.

-- The JSON formatting is simple, and structured and generated using gemini. 






