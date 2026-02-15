 import { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabase';
import { Form, Button, Table, Badge } from 'react-bootstrap';
import { gsap } from 'gsap';
import { toast } from 'react-toastify';
import { FaExclamationTriangle } from 'react-icons/fa';

function Complaints() {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [complaints, setComplaints] = useState([]);
  const formRef = useRef(null);

  useEffect(() => {
    fetchComplaints();
    gsap.fromTo(formRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 });

    // Real-time listener for complaints
    const channel = supabase.channel('complaints')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'complaints' }, () => {
        fetchComplaints();
        toast.info('Complaint status updated!');
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const fetchComplaints = async () => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user.id;
    const { data } = await supabase.from('complaints').select('*').eq('user_id', userId);
    setComplaints(data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData.user.id;

    await supabase.from('complaints').insert({
      category,
      description,
      user_id: userId,
      status: 'Submitted'
    });

    toast.success('Complaint Submitted!');
    setCategory('');
    setDescription('');
    fetchComplaints();
  };

  return (
    <div ref={formRef} className="fade-in card p-4">
      <h3 className="mb-3"><FaExclamationTriangle /> Submit Complaint</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Category</Form.Label>
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="">Select Category</option>
            <option value="Internet">Internet</option>
            <option value="Electricity">Electricity</option>
            <option value="Water">Water</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Other">Other</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={3}
          />
        </Form.Group>
        <Button variant="primary" type="submit" className="mt-2 w-100">Submit</Button>
      </Form>

      <h4 className="mt-4">Your Complaints</h4>
      <Table striped bordered hover responsive className="mt-2">
        <thead>
          <tr>
            <th>Category</th>
            <th>Description</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map(comp => (
            <tr key={comp.id}>
              <td>{comp.category}</td>
              <td>{comp.description}</td>
              <td>
                <Badge bg={
                  comp.status === 'Submitted' ? 'warning' :
                  comp.status === 'In Progress' ? 'info' :
                  'success'
                }>
                  {comp.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Complaints;