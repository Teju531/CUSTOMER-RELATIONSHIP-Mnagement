import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

function Interactions({ customerId }) {
  const [note, setNote] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [interactions, setInteractions] = useState([]);

  useEffect(() => {
    fetchInteractions();
  }, [customerId]);

  const fetchInteractions = async () => {
    const { data, error } = await supabase
      .from('interactions')
      .select('*')
      .eq('customer_id', customerId)
      .order('created_at', { ascending: false });

    if (!error) setInteractions(data);
  };

  const addInteraction = async () => {
    if (!note) return alert('Note required');

    const { error } = await supabase.from('interactions').insert({
      customer_id: customerId,
      note,
      follow_up_date: followUpDate || null,
    });

    if (!error) {
      setNote('');
      setFollowUpDate('');
      fetchInteractions();
    }
  };

  return (
    <div style={{ marginTop: 10 }}>
      <h4>Interactions History</h4>

      <textarea
        placeholder="Interaction note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <br />

      <input
        type="date"
        value={followUpDate}
        onChange={(e) => setFollowUpDate(e.target.value)}
      />
      <br />

      <button onClick={addInteraction}>Add Interaction</button>

      <ul>
        {interactions.map((i) => (
          <li key={i.id}>
            {i.note}
            {i.follow_up_date && (
              <span style={{ color: '#1976d2' }}>{' '}• Follow-up: {i.follow_up_date}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Interactions;
