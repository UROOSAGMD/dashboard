 import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import { gsap } from 'gsap';
import { toast } from 'react-toastify';
import { supabase } from '../supabase';
import { FaUserPlus } from 'react-icons/fa';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const formRef = useRef(null);

  useEffect(() => {
    // GSAP animation for fade-in
    gsap.fromTo(formRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 });
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Signup successful! Check your email.');
      navigate('/'); // redirect to login
    }
  };

  return (
    <div className="auth-container" ref={formRef}>
      <h3><FaUserPlus /> Signup</h3>
      <Form onSubmit={handleSignup}>
        <Form.Group>
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={email}
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>
        <Form.Group>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit">Signup</Button>
      </Form>
      <p className="mt-2">
        Already have an account? <span style={{ color: '#0057a8', cursor: 'pointer' }} onClick={() => navigate('/')}>Login</span>
      </p>
    </div>
  );
}

export default Signup;