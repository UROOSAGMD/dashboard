 import { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabase';
import { Form, Button, Table, Badge } from 'react-bootstrap';
import { gsap } from 'gsap';
import { toast } from 'react-toastify';
import { FaSearch } from 'react-icons/fa';

function LostFound() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([]);
  const formRef = useRef(null);

  useEffect(() => {
    fetchPosts();
    gsap.fromTo(formRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 });

    const channel = supabase.channel('lost-found')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lost_found_items' }, () => {
        fetchPosts();
        toast.info('Status updated!');
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const fetchPosts = async () => {
    const { data } = await supabase.from('lost_found_items')
      .select('*')
      .eq('user_id', (await supabase.auth.getUser()).data.user.id);
    setPosts(data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let imageUrl = null;
    if (image) {
      const { data: uploadData, error } = await supabase.storage
        .from('images')
        .upload(`${Date.now()}_${image.name}`, image);
      if (uploadData) {
        imageUrl = supabase.storage.from('images').getPublicUrl(uploadData.path).data.publicUrl;
      }
    }

    await supabase.from('lost_found_items').insert({
      title, description, image_url: imageUrl,
      user_id: (await supabase.auth.getUser()).data.user.id,
      status: 'Pending'
    });

    fetchPosts();
    toast.success('Posted!');
  };

  return (
    <div ref={formRef} className="fade-in card p-4">
      <h3><FaSearch /> Lost & Found</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Control placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required className="mb-2"/>
        <Form.Control as="textarea" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required className="mb-2"/>
        <Form.Control type="file" onChange={(e) => setImage(e.target.files[0])} />
        {image && <img src={URL.createObjectURL(image)} alt="Preview" className="img-preview" />}
        <Button type="submit" variant="secondary" className="mt-2">Post</Button>
      </Form>
      <Table striped bordered hover responsive className="mt-4">
        <thead><tr><th>Title</th><th>Status</th></tr></thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td><Badge bg={post.status === 'Pending' ? 'warning' : 'success'}>{post.status}</Badge></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default LostFound;