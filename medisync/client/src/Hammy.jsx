// Hammy.jsx
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Form, Button, Card, InputGroup } from "react-bootstrap";
import { motion, AnimatePresence, color } from "framer-motion";
import "./App.css";
import { auth } from "./firebase";
import Nav from "./nav";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const Hammy = () => {
  const [messages, setMessages] = useState([
    { id: Date.now(), sender: "hammy", text: "Hey! I’m Hammy 💙 Your little buddy. How’s your day?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // Smooth auto-scroll to bottom when messages update
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  // Keep input focused after every message (including after send)
  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [messages]);

  // Fetch chat history on mount
  useEffect(() => {
    const fetchHistory = async () => {
      if (!auth.currentUser) return;
      try {
        const res = await axios.get(
          `${API_BASE}/api/chat/history/${auth.currentUser.uid}`
        );
        // Map DB messages to your UI format
        setMessages(
          res.data.map((msg) => ({
            id: msg._id,
            sender: msg.sender,
            text: msg.text,
          }))
        );
      } 
      catch (err) {
        console.error("Failed to fetch chat history", err);
      }
    };
    fetchHistory();
  }, []);

  const pushMessage = (msg) => {
    setMessages((prev) => [...prev, { id: Date.now() + Math.random(), ...msg }]);
  };

  const sendMessage = async (e) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    pushMessage({ sender: "user", text: trimmed });
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/api/chat`, {
        message: trimmed,
        userId: auth.currentUser?.uid,
      });

      const replyText = res?.data?.reply ?? "Hmm... I’m thinking 🤔";
      pushMessage({ sender: "hammy", text: replyText });
    } catch (error) {
      pushMessage({ sender: "hammy", text: "⚠️ Oops! Something went wrong talking to me." });
      console.error("Hammy API error:", error);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.focus(); // <-- keep input focused
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="vw-100 hammy-page"
    >
      <Container fluid className="vh-100 d-flex flex-column p-0">
        {/* Header */}
        <Nav/>
        <motion.div
          className="hammy-header"
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <div>
            <h5 className="mb-0">🐹 Hammy</h5>
            <small className="muted">Your friendly assistant</small>
          </div>
        </motion.div>

        {/* Messages area */}
        <main
          ref={scrollRef}
          className="chat-area"
        >
          <div className="messages">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`msg ${msg.sender === "user" ? "user" : "hammy"}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="bubble">
                    <div className="bubble-text" style={{ whiteSpace: "pre-wrap" }}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* typing indicator */}
            {loading && (
              <div className=" typing small fst-italic" >Hammy is typing...</div>
            )}

            <div ref={endRef} />
          </div>
        </main>

        {/* Input bar */}
        <footer className="chat-input-bar">
          <Form onSubmit={sendMessage} className="w-100">
            <InputGroup>
              <Form.Control
                ref={inputRef}
                as="textarea"
                rows={1}
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                disabled={loading}
                style={{ resize: "none", borderRadius: 12 }}
              />
              <Button
                type="submit"
                className="ms-2 btn-send"
                disabled={loading || !input.trim()}
              >
                {loading ? "..." : (
                  <>
                    Send
                    <svg
                      style={{ marginLeft: 8, marginBottom: 2 }}
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M3 20v-6l13-2-13-2V4l18 8-18 8z"
                        fill="#fff"
                      />
                    </svg>
                  </>
                )}
              </Button>
            </InputGroup>
          </Form>
        </footer>
      </Container>
    </motion.div>
  );
};

export default Hammy;
