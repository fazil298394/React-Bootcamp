import { useState } from 'react';
import { BsEmojiAngryFill } from 'react-icons/bs';
import { BsEmojiGrinFill } from 'react-icons/bs';
import { BsFillEmojiAstonishedFill } from 'react-icons/bs';

function App() {

  const [msg, setMsg] = useState('');

  const handleClickEmojis = (value) => () => {
    if (value === 'Excellent') {
      setMsg('Thank you for your excellent rating!');
    } else if (value === 'Average') {
      setMsg('Thank you for your average rating. We will try to do better.');
    } else {
      setMsg('We are sorry to hear about your bad experience. We will strive to improve.');
    }
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      {!msg?.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", height: "90vh", gap: "20px" }}>
          <button onClick={handleClickEmojis('Excellent')}><BsEmojiGrinFill /></button>
          <button onClick={handleClickEmojis('Average')}><BsFillEmojiAstonishedFill /></button>
          <button onClick={handleClickEmojis('Bad')}><BsEmojiAngryFill /></button>
        </div>
      )}

      {msg?.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", }} >
          <h1 style={{ textAlign: "center" }}>✔ {msg}</h1>
          <button onClick={() => setMsg('')}>Back</button>
        </div>
      )}
    </div>
  )
}

export default App;
