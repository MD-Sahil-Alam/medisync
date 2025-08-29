import React, { useState } from "react";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import { auth, googleProvider, updateProfile } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./auth.css";
import Nav from "./nav";

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: username });
      }
      // Animate then redirect
      setTimeout(() => navigate("/chat"), 400);
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setTimeout(() => navigate("/chat"), 400);
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    }
    setLoading(false);
  };

  return (
    <>
   <Nav/>
    <motion.div
      className="d-flex align-items-center justify-content-center min-vh-100"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6, type: "spring" }}
      style={{ background: "linear-gradient(135deg, #ff9800 0%, #fff3e0 100%)" }}
    >
      <Card style={{ minWidth: 350, maxWidth: 400, width: "70%", boxShadow: "0 8px 32px #ff980055" }}>
        <Card.Body>
          <div className="text-center mb-4 ">
            <h2 style={{ color: "#ff9800", fontWeight: 700, letterSpacing: 1 }}>Medisync</h2>
            <div style={{ fontSize: 18, color: "#ff9800b0" }}>
              {isLogin ? "Welcome back!" : "Create your account"}
            </div>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit} autoComplete="off">
            {!isLogin && (
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  autoFocus
                  placeholder="Enter your username"
                />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus={isLogin}
                placeholder="Enter your email"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />
            </Form.Group>
            <Button
              variant="warning"
              type="submit"
              className="w-100"
              disabled={loading}
              style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}
            >
              {loading ? <Spinner size="sm" /> : isLogin ? "Login" : "Sign Up"}
            </Button>
          </Form>
          <Button
            variant="outline-warning"
            className="w-100 mt-3 d-flex align-items-center justify-content-center"
            onClick={handleGoogle}
            disabled={loading}
            style={{ fontWeight: 600, fontSize: 16 }}
          >
          
            {loading ? <Spinner size="sm" /> : "Sign in with Google"}
          </Button>
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={() => setIsLogin(!isLogin)}
              disabled={loading}
              style={{ color: "#ff9800", fontWeight: 600 }}
            >
              {isLogin
                ? "Don't have an account? Sign Up"
                : "Already have an account? Login"}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
     </>
  );
};

export default AuthForm;