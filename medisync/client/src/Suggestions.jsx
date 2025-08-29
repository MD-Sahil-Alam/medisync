import React, { useState } from 'react';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';
import Nav from './nav';
import "./sus.css";

const users = [
  { name: "Aarav Mehta", summary: "Aarav loves hackathons and building cool startup ideas.", interests: ["hackathons", "startups", "coding"] },
  { name: "Ishita Singh", summary: "Ishita is a dancer who also enjoys exploring new ventures.", interests: ["dance", "startups", "creativity"] },
  { name: "Rohan Gupta", summary: "Rohan is into writing and dreams of mixing creativity with tech.", interests: ["writing", "blogging", "storytelling", "startups"] },
  { name: "Simran Nair", summary: "Simran loves making videos and working on digital projects.", interests: ["video", "editing", "creativity", "hackathons"] },
  { name: "Kabir Sharma", summary: "Kabir is a gamer who enjoys coding and hackathons.", interests: ["gaming", "coding", "hackathons", "tech"] },
  { name: "Ananya Roy", summary: "Ananya writes music and explores startup culture.", interests: ["music", "lyrics", "writing", "startups"] },
  { name: "Vihaan Kapoor", summary: "Vihaan is into fitness and loves building health-tech ideas.", interests: ["fitness", "dance", "health", "tech"] },
  { name: "Meera Iyer", summary: "Meera enjoys art, editing, and startup brainstorming.", interests: ["art", "design", "editing", "startups"] },
  { name: "Aditya Verma", summary: "Aditya creates comedy content and experiments with reels.", interests: ["comedy", "content", "reels", "startups"] },
  { name: "Priya Deshmukh", summary: "Priya loves storytelling and creative communities.", interests: ["writing", "poetry", "storytelling", "community"] },
  { name: "Siddharth Malhotra", summary: "Siddharth is into filmmaking and hackathon projects.", interests: ["film", "photography", "videography"] },
  { name: "Kritika Jain", summary: "Kritika enjoys dance, theatre, and creative startups.", interests: ["dance", "theatre", "performance", "startups"] }
];

const Suggestions = () => {
  const [sent, setSent] = useState(Array(users.length).fill(false));

  const handleSend = idx => {
    setSent(prev => {
      const updated = [...prev];
      updated[idx] = !updated[idx]; // Toggle state
      return updated;
    });
  };

  return (
    <>
      <Nav />
      <h1>Hammy Suggested:😉</h1>
      <div className="container sus py-5">
        <div className="row g-4">
          {users.map((user, idx) => (
            <div className="col-md-3 col-sm-6" key={idx}>
              <motion.div
                className="card h-100 shadow position-relative"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="card-body">
                  <h5 className="card-title">{user.name}</h5>
                  <p className="card-text">{user.summary}</p>
                  <div className="mt-2">
                    {user.interests.map((interest, i) => (
                      <span
                        key={i}
                        className="badge bg-primary me-1 mb-1"
                        style={{ fontSize: "0.85em", fontWeight: 400 }}
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                  <motion.button
                    className={`custom-req-btn mt-3 w-100`}
                    onClick={() => handleSend(idx)}
                  >
                    <motion.span
                      className="fill-bg"
                      initial={false}
                      animate={sent[idx] ? { width: "100%" } : { width: "0%" }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                    <motion.span transition={{ duration: 0.5, ease: "easeInOut" }} className="btn-text" style={{ position: "relative", zIndex: 2 }}>
                      {sent[idx] ? "Request Sent" : "Send Request"}
                    </motion.span>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Suggestions;