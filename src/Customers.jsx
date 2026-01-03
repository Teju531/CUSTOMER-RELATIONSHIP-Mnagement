import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import Interactions from './Interactions';

function Customers({ session }) {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) setCustomers(data);
  };

  const addCustomer = async () => {
    if (!name) return alert('Name required');

    const { error } = await supabase.from('customers').insert({
      name,
      email,
      phone,
      user_id: session.user.id,
    });

    if (!error) {
      setName('');
      setEmail('');
      setPhone('');
      fetchCustomers();
    }
  };

  return (
    <div className="card">
      <h2>Customers</h2>
      <h3>Total Customers: {customers.length}</h3>

      {/* Customer input toolbar */}
      <div className="customer-form">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={addCustomer}>Add Customer</button>
      </div>

      <hr style={{ margin: '20px 0', borderColor: '#333' }} />

      {/* Customer list */}
      {customers.map((c) => (
        <div key={c.id} className="customer-item">
          <strong>{c.name}</strong> – {c.email}

          {/* Interactions */}
          <Interactions customerId={c.id} />
        </div>
      ))}
    </div>
  );
}

export default Customers;
