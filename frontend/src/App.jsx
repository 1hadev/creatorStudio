import { useEffect, useState } from "react";
import "./App.css";


function HomeHeader(){
  return(
    <div id="homeHead">
         <img src="https://www.makersparkedu.com/manus-storage/MS_logo_8ffdbb5f.png" width="200px" height="60px" alt="MakerSpark Logo"/>
         <h1>Welcome Back, Teacher !</h1>
    </div>
  ) ; 
}

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-card">
        <h2>Chapter Creator Studio</h2>
        <p className="hero-desc">
          Transform free‑text chapter descriptions into structured, teacher‑ready
          formats. Manage learning objectives, teaching materials, assessments,
          and workbench notes – all in one place.
        </p>

        {/* 3 Feature Boxes */}
        <div className="feature-grid">
          <div className="feature-box">
            <span className="feature-icon"></span>
            <h3>1. AI Structuring</h3>
            <p>Convert raw text into clean, organized JSON chapters instantly.</p>
          </div>
          <div className="feature-box">
            <span className="feature-icon"></span>
            <h3>2. Dynamic Assessments</h3>
            <p>Auto‑generate MCQ, True/False, Sequencing, and Matching.</p>
          </div>
          <div className="feature-box">
            <span className="feature-icon"></span>
            <h3>3. Teacher Dashboard</h3>
            <p>Preview everything with a clean, interactive side‑by‑side layout.</p>
          </div>
        </div>
       <a href="https://www.makersparkedu.com/"><button className="hero-btn">About Us</button></a>
      </div>
    </section>
  );
}

function HomeDashBoard({onOpenCourse}){
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/chapters/5");
        const data = await res.json();

        // Real course from the backend
        const realCourse = {
          id: "5",
          // TITLE = SUBJECT (e.g., "General Studies")
          title: data.metadata?.subject || "General Studies",
          grade: data.metadata?.grade || "Primary 5",
          subject: data.metadata?.subject || "General Studies",
          // CONTENT = FULL OBJECTIVES
          objectives: data.learning_objectives || [],
          summary: data.lesson_content?.summary || "",
          level: "BEGINNER",
          isActive: true,
          bgImage: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop&crop=center",
          raw: data 
        };

        // Dummy courses (realistic yet fake subjects description generated using gemini)
        const dummyCourses = [
          {
            id: "dummy-1",
            title: "Science",
            grade: "Primary 6",
            subject: "Science",
            objectives: [
              "Identify the planets in our solar system.",
              "Describe the phases of the moon.",
              "Explain why stars appear to twinkle.",
              "Understand the basic concept of gravity."
            ],
            level: "INTERMEDIATE",
            isActive: false,
            bgImage: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=600&h=400&fit=crop&crop=center",
          },
          {
            id: "dummy-2",
            title: "Mathematics",
            grade: "Primary 4",
            subject: "Mathematics",
            objectives: [
              "Recognize and write fractions.",
              "Add and subtract fractions with like denominators.",
              "Convert fractions to decimals.",
              "Solve real-world problems using fractions."
            ],
            level: "BEGINNER",
            isActive: false,
            bgImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop&crop=center",
          },
          {
            id: "dummy-3",
            title: "English",
            grade: "Primary 5",
            subject: "English",
            objectives: [
              "Identify the main idea in a text.",
              "Use descriptive adjectives effectively.",
              "Sequence events in a story correctly.",
              "Write a short narrative with a clear beginning, middle, and end."
            ],
            level: "INTERMEDIATE",
            isActive: false,
            bgImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=400&fit=crop&crop=center",
          },
        ];

        setCourses([realCourse, ...dummyCourses]);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  /*Robust Error Detection during final proofreading*/
  if (loading) {
    return (
      <div className="course-section">
        <h2 className="section-title">📚 Available Courses</h2>
        <div className="course-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="course-card-skeleton">
              <div className="skeleton-title"></div>
              <div className="skeleton-line"></div>
              <div className="skeleton-line short"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="course-section">
      <div className="section-header">
        <h2 className="section-title">📚 Available Courses</h2>
        <span className="section-count">{courses.filter(c => c.isActive).length} active</span>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <div
            key={course.id}
            className={`course-card ${!course.isActive ? "coming-soon" : ""}`}
            style={{ backgroundImage: `url(${course.bgImage})` }}
          >
            <div className="course-card-top">
              <div className="course-tags">
                <span className="tag-course">COURSE</span>
                <span className={`tag-level ${course.level.toLowerCase()}`}>
                  {course.level}
                </span>
              </div>
              <h3 className="course-card-title">{course.title}</h3>
              <div className="course-meta-line">
                <span>{course.grade}</span>
                <span>•</span>
                <span>{course.subject}</span>
              </div>
              {/* FULL OBJECTIVES LIST */}
              <div className="objectives-list">
                <span className="obj-label-small">Learning Objectives: </span>
                <ul>
                  {course.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="course-card-bottom">
              {course.isActive ? (
                <button className="course-btn active" onClick={() => onOpenCourse(course)}>Open →</button>
              ) : (
                <span className="coming-soon-badge">🔜 Coming Soon</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailView({ onBack, course }) {
  const [isSideCollapsed, setSideCollapse] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  // ----- ASSESSMENT STATES -----
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [tfAnswers, setTfAnswers] = useState({});
  const [seqOrder, setSeqOrder] = useState([]);
  const [matchSelections, setMatchSelections] = useState({});
  const [fillAnswers, setFillAnswers] = useState({});
  const [fillChecked, setFillChecked] = useState(false);

  // ----- Extract data -----
  const data = course?.raw || {};
  const sequence = data.metadata?.delivery_sequence || [];
  const materials = data.teaching_materials || [];
  const assessments = data.assessments || {};
  const objectives = course?.objectives || [];


  // ----- Sidebar items -----
  const sidebarItems = sequence.map((step) => {
    let label = "";
    if (step.type === "teaching_material") {
      const mat = materials.find((m) => m.type === step.format && m.title === step.reference_title);
      label = `${step.step}. ${step.format}: ${mat?.title || step.reference_title}`;
    } else {
      const map = { multiple_choice: "MCQ", true_false: "T/F", sequencing: "Sequencing", matching: "Matching", fill_in_blanks: "Fill-in" };
      label = `${step.step}. ${map[step.format] || step.format}`;
    }
    return { ...step, label };
  });

  const getMaterial = (format, title) => materials.find((m) => m.type === format && m.title === title);

  // 1. VIDEO
  const renderVideo = (mat) => (
    <div>
      <h3># {mat.title}</h3>
      <p>{mat.description}</p>
      <div className="video-container">
        <iframe
          width="694"
          height="390"
          src="https://www.youtube.com/embed/tkZAfShBMmU"
          title="100 Household Items for Kids | Learn Everyday Objects at Home| English Vocabulary"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );

  // 2. SLIDE DECK
  const renderSlides = (mat) => {
    const slides = mat.slides || [];
    if (!slides.length) return <p>{mat.description}</p>;
    const slide = slides[slideIndex] || slides[0];
    return (
      <div>
        <h3>📊 {mat.title}</h3>
        <div className="slide-box">
          <p><strong>{slide.title}</strong></p>
          <p>{slide.content}</p>
        </div>
        <div className="slide-nav">
          <button onClick={() => setSlideIndex(slideIndex - 1)} disabled={slideIndex === 0}>←</button>
          <span>{slideIndex + 1} / {slides.length}</span>
          <button onClick={() => setSlideIndex(slideIndex + 1)} disabled={slideIndex === slides.length - 1}>→</button>
        </div>
      </div>
    );
  };

  // 3. PDF
  const renderPDF = (mat) => (
    <div>
      <h3># {mat.title}</h3>
      <div className="pdf-box"><p>{mat.description}</p></div>
    </div>
  );

  // 4. MULTIPLE CHOICE (uses top-level mcqAnswers)
  const renderMCQ = (assessment) => {
    const questions = assessment.questions || [];

    const handleClick = (qIdx, choice) => {
      const correct = questions[qIdx].correct_answer;
      setMcqAnswers((prev) => ({ ...prev, [qIdx]: { selected: choice, correct } }));
    };

    return (
      <div>
        <h3># Multiple Choice</h3>
        {questions.map((q, qIdx) => {
          const ans = mcqAnswers[qIdx];
          return (
            <div key={qIdx} className="q-block">
              <p><strong>{qIdx + 1}. {q.question}</strong></p>
              <div className="options">
                {q.choices.map((choice) => {
                  let cls = "opt";
                  if (ans) {
                    if (choice === ans.correct) cls += " correct";
                    else if (choice === ans.selected && choice !== ans.correct) cls += " wrong";
                  }
                  return (
                    <button key={choice} className={cls} onClick={() => handleClick(qIdx, choice)}>
                      {choice}
                      {ans && choice[0] === ans.correct && " ✅"}
                      {ans && choice[0] === ans.selected && choice[0] !== ans.correct && " ❌"}
                    </button>
                  ); 
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 5. TRUE/FALSE (uses top-level tfAnswers)
  const renderTF = (assessment) => {
    const questions = assessment.questions || [];

    const toggle = (idx, val) => {
      const correct = questions[idx].answer;
      setTfAnswers((prev) => ({ ...prev, [idx]: { selected: val, correct } }));
    };

    return (
      <div>
        <h3># True / False</h3>
        {questions.map((q, idx) => {
          const ans = tfAnswers[idx];
          return (
            <div key={idx} className="q-block">
              <p><strong>{idx + 1}. {q.question}</strong></p>
              <div className="tf-options">
                {[true, false].map((val) => {
                  let cls = "opt";
                  if (ans) {
                    if (ans.selected === val && ans.correct === val) cls += " correct";
                    else if (ans.selected === val && ans.correct !== val) cls += " wrong";
                  }
                  return (
                    <button key={val} className={cls} onClick={() => toggle(idx, val)}>
                      {val ? "True" : "False"}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 6. SEQUENCING (uses top-level seqOrder)
  const renderSequencing = (assessment) => {
    const seqQ = assessment.questions?.[0];
    if (!seqQ) return <p>No sequencing data.</p>;
    const steps = seqQ.steps || [];

    const move = (from, to) => {
      if (to < 0 || to >= seqOrder.length) return;
      const newOrder = [...seqOrder];
      const [removed] = newOrder.splice(from, 1);
      newOrder.splice(to, 0, removed);
      setSeqOrder(newOrder);
    };

    const resetOrder = () => setSeqOrder(steps.map((_, i) => i));
    const isCorrect = JSON.stringify(seqOrder) === JSON.stringify(steps.map((_, i) => i));

    return (
      <div>
        <h3># Sequencing</h3>
        <p>Click ▲/▼ to reorder.</p>
        {seqOrder.map((origIdx, displayIdx) => (
          <div key={origIdx} className="seq-item">
            <span className="seq-num">{displayIdx + 1}</span>
            <span>{steps[origIdx]}</span>
            <div className="seq-arrows">
              <button onClick={() => move(displayIdx, displayIdx - 1)} disabled={displayIdx === 0}>▲</button>
              <button onClick={() => move(displayIdx, displayIdx + 1)} disabled={displayIdx === seqOrder.length - 1}>▼</button>
            </div>
          </div>
        ))}
        <button onClick={resetOrder}>↺ Reset</button>
        {isCorrect && <p className="feedback">✅ Perfect!</p>}
      </div>
    );
  };

  // 7. MATCHING (uses top-level matchSelections)
  const renderMatching = (assessment) => {
    const matchQ = assessment.questions?.[0];
    if (!matchQ) return <p>No matching data.</p>;

    const leftItems = matchQ.left_items.map((item) => {
      const [id, ...rest] = item.split(":");
      return { id: id.trim(), text: rest.join(":").trim() };
    });
    const rightItems = matchQ.right_items.map((item) => {
      const [id, ...rest] = item.split(":");
      return { id: id.trim(), text: rest.join(":").trim() };
    });

    const correctMap = {};
    matchQ.correct_pairs.forEach((pair) => { correctMap[pair[0]] = pair[1]; });

    const allMatched = leftItems.every((item) => matchSelections[item.id]);
    const allCorrect = allMatched && leftItems.every((item) => matchSelections[item.id] === correctMap[item.id]);

    return (
      <div>
        <h3># Matching</h3>
        {leftItems.map((left) => (
          <div key={left.id} className="match-row">
            <span>{left.text}</span>
            <select
              value={matchSelections[left.id] || ""}
              onChange={(e) => setMatchSelections((prev) => ({ ...prev, [left.id]: e.target.value }))}
            >
              <option value="">Select…</option>
              {rightItems.map((r) => (
                <option key={r.id} value={r.id}>{r.text}</option>
              ))}
            </select>
          </div>
        ))}
        {allMatched && allCorrect && <p className="feedback">✅ All correct!</p>}
        {allMatched && !allCorrect && <p className="feedback">❌ Some incorrect.</p>}
      </div>
    );
  };

  // 8. FILL-IN-THE-BLANKS (uses top-level fillAnswers and fillChecked)
  const renderFill = (assessment) => {
    const questions = assessment.questions || [];

    return (
      <div>
        <h3># Fill in the Blanks</h3>
        {questions.map((q, idx) => {
          const user = fillAnswers[idx]?.trim() || "";
          const correct = q.answer;
          let status = "";
          let cls = "fill-input";
          if (fillChecked) {
            if (user.toLowerCase() === correct.toLowerCase()) {
              status = "✅";
              cls += " correct";
            } else {
              status = "❌";
              cls += " wrong";
            }
          }
          return (
            <div key={idx} className="fill-q">
              <p>{q.question}</p>
              <div className="fill-row">
                <input
                  type="text"
                  className={cls}
                  value={user}
                  onChange={(e) => setFillAnswers((prev) => ({ ...prev, [idx]: e.target.value }))}
                  placeholder="Type answer…"
                />
                {fillChecked && <span>{status}</span>}
              </div>
            </div>
          );
        })}
        <button onClick={() => setFillChecked(true)}>Check Answers</button>
      </div>
    );
  };

  // ----- MAIN RENDER SWITCH -----
  const renderContent = (step) => {
    if (!step) return <p>Select a step.</p>;

    if (step.type === "teaching_material") {
      const mat = getMaterial(step.format, step.reference_title);
      if (!mat) return <p>Material not found.</p>;
      if (step.format === "Video") return renderVideo(mat);
      if (step.format === "Slide Deck") return renderSlides(mat);
      if (step.format === "PDF") return renderPDF(mat);
      return <p>Unknown format.</p>;
    }

    if (step.type === "assessment") {
      const assessment = assessments[step.format];
      if (!assessment) return <p>Assessment not found.</p>;
      if (step.format === "multiple_choice") return renderMCQ(assessment);
      if (step.format === "true_false") return renderTF(assessment);
      if (step.format === "sequencing") return renderSequencing(assessment);
      if (step.format === "matching") return renderMatching(assessment);
      if (step.format === "fill_in_blanks") return renderFill(assessment);
      return <p>Unknown assessment.</p>;
    }

    return <p>Unknown step.</p>;
  };

  const currentStep = sidebarItems[activeStep] || null;

  // ----- RENDER -----
  return (
    <div className="detail-view">
      {/* Top Nav */}
      <div className="detail-nav">
        <button className="back-btn" onClick={onBack}>← Back to Courses</button>
        <span className="detail-title">{course?.title || "Course"}</span>
      </div>

      {/* Main Layout */}
      <div className="detail-body">
        {/* Sidebar */}
        {!isSideCollapsed ? (
          <div className="detail-sidebar">
            <div className="sidebar-header">
              <span>CONTENTS</span>
              <img
                onClick={() => setSideCollapse(true)}
                src="https://cdn-icons-png.flaticon.com/128/9777/9777564.png"
                height="25"
                width="25"
                alt="Collapse"
              />
            </div>
            {sidebarItems.map((item, idx) => (
              <button
                key={item.step}
                className={`sidebar-item ${activeStep === idx ? "active" : ""}`}
                onClick={() => setActiveStep(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="sidebar-collapsed">
            <img
              onClick={() => setSideCollapse(false)}
              src="https://cdn-icons-png.flaticon.com/128/9777/9777564.png"
              height="25"
              width="25"
              alt="Expand"
            />
          </div>
        )}

        {/* Content */}
        <div className="detail-content">
          {/* Objectives bar */}
          <div className="obj-bar">
            <div>
              <strong># Learning Objectives</strong>
              <div className="obj-tags">
                {objectives.map((o, i) => (
                  <span key={i}>{o}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="content-main">
            {renderContent(currentStep)}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [view, setView] = useState("home")  ; 
  const[selectedCourse, setSelectedCourse] = useState(null) ;
  
  const handleOpenCourse = (course) =>{
    setSelectedCourse(course) ; 
    setView("detail") ; 
  };

  const handleBack = () =>{
    setView("home"); 
    setSelectedCourse(null) ; 
  }

  if(view === "home"){
  return(
  <div className = "homeWhole">
   <HomeHeader/> 
   <HeroSection/>
   <HomeDashBoard onOpenCourse = {handleOpenCourse} />
  </div>
  )
}
 return (
  <div className = "homeWhole">
    <DetailView onBack={handleBack} course={selectedCourse} />
  </div>
 )
}

export default App;
