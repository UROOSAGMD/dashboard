 import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { useNavigate, NavLink } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';
import { FaHome, FaSearch, FaExclamationTriangle, FaHandsHelping } from 'react-icons/fa';
import { gsap } from 'gsap';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (!user) navigate('/');
    };
    getUser();

    gsap.from(".module-card", { opacity: 0, y: 30, stagger: 0.2, duration: 1, ease: "power3.out" });

    const { data: listener } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, [navigate]);

  if (!user) return null;

  return (
    <div>
      <h3 className="text-center"><FaHome /> Dashboard - Welcome, {user.email}</h3>
      <div className="row g-4 mt-3">
        <div className="col-md-4">
          <Card className="module-card text-center p-3">
            <FaSearch size={40} color="#66b032" />
            <Card.Body>
              <Card.Title>Lost & Found</Card.Title>
              <Card.Text>Post or view lost/found items</Card.Text>
              <Button as={NavLink} to="/lost-found" variant="success">Go</Button>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-4">
          <Card className="module-card text-center p-3">
            <FaExclamationTriangle size={40} color="#0057a8" />
            <Card.Body>
              <Card.Title>Complaints</Card.Title>
              <Card.Text>Submit and track complaints</Card.Text>
              <Button as={NavLink} to="/complaints" variant="primary">Go</Button>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-4">
          <Card className="module-card text-center p-3">
            <FaHandsHelping size={40} color="#66b032" />
            <Card.Body>
              <Card.Title>Volunteer</Card.Title>
              <Card.Text>Register as a volunteer</Card.Text>
              <Button as={NavLink} to="/volunteer" variant="success">Go</Button>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;