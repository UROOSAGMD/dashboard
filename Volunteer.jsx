 import { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabase';
import { Form, Button, Table, Badge } from 'react-bootstrap';
import { gsap } from 'gsap';
import { toast } from 'react-toastify';
import { FaHandsHelping } from 'react-icons/fa';

function Volunteer() {
  const [name, setName] = useState('');
  const [event, setEvent] = useState('');
  const [availability, setAvailability] = useState('');
  const [volunteers, setVolunteers] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    checkUser();
    gsap.fromTo(formRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 });

    const channel = supabase.channel('volunteers')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'volunteers' }, () => {
        checkUser();
        toast.info('Volunteer list updated!');
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    if (user.email === 'admin@saylani.com') setIsAdmin(true);
    fetchVolunteers(user.id);
  };

  const fetchVolunteers = async (userId) => {
    let query = supabase.from('volunteers').select('*');
    if (!isAdmin) query = query.eq('user_id', userId);
    const { data } = await query;
    setVolunteers(data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();

    await supabase.from('volunteers').insert({
      name,
      event,
      availability,
      user_id: user.id
    });

    toast.success('Registered as Volunteer!');
    setName('');
    setEvent('');
    setAvailability('');
    fetchVolunteers(user.id);
  };

  return (
    <div ref={formRef} className="fade-in card p-4">
      <h3 className="mb-3"><FaHandsHelping /> Volunteer Registration</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Name</Form.Label>
          <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Event</Form.Label>
          <Form.Select value={event} onChange={(e) => setEvent(e.target.value)} required>
            <option value="">Select Event</option>
            <option value="Campus Cleanup">Campus Cleanup</option>
            <option value="Tech Workshop">Tech Workshop</option>
            <option value="Charity Drive">Charity Drive</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Availability (Date/Time)</Form.Label>
          <Form.Control value={availability} onChange={(e) => setAvailability(e.target.value)} required />
        </Form.Group>
        <Button type="submit" variant="secondary" className="mt-2 w-100">Register</Button>
      </Form>

      <h4 className="mt-4">{isAdmin ? 'All Volunteers' : 'Your Registrations'}</h4>
      <Table striped bordered hover responsive className="mt-2">
        <thead>
          <tr>
            <th>Name</th>
            <th>Event</th>
            <th>Availability</th>
          </tr>
        </thead>
        <tbody>
          {volunteers.map(vol => (
            <tr key={vol.id}>
              <td>{vol.name}</td>
              <td><Badge bg="info">{vol.event}</Badge></td>
              <td>{vol.availability}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Volunteer;