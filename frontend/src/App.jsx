import React, { useState } from 'react';

// --- STYLES --- (No changes here)
const styles = {
  container: { minHeight: '100vh', backgroundColor: '#FDF5E6', fontFamily: 'sans-serif', padding: '16px' },
  header: { textAlign: 'center', marginBottom: '16px' },
  title: { fontSize: '2.25rem', fontWeight: 'bold', color: '#6B4F4B' },
  subtitle: { fontSize: '1rem', color: '#A57C65' },
  mainGrid: { display: 'grid', gridTemplateColumns: '1fr', gap: '24px', maxWidth: '1280px', margin: '0 auto' },
  card: { backgroundColor: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(10px)', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)', padding: '24px', border: '1px solid #E5E7EB' },
  cardTitle: { fontSize: '1.5rem', fontWeight: '600', marginBottom: '16px', color: '#6B4F4B' },
  label: { display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '4px' },
  select: { width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #D1D5DB' },
  textarea: { width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #D1D5DB', marginTop: '4px' },
  buttonPrimary: { width: '100%', padding: '10px 16px', color: 'white', fontWeight: 'bold', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: '#D48C2E', marginTop: '16px' },
  buttonSecondary: { width: '100%', padding: '8px 12px', color: 'white', fontWeight: 'bold', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: '#A57C65', marginTop: '8px' },
  conversationBox: { minHeight: '96px', overflowY: 'auto', padding: '16px', backgroundColor: '#F9FAFB', borderRadius: '6px', border: '1px solid #E5E7EB', wordWrap: 'break-word' },
  '@media (min-width: 1024px)': {
    mainGrid: { gridTemplateColumns: 'repeat(3, 1fr)' },
    citizenPanel: { gridColumn: 'span 1' },
    rightColumn: { gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }
  }
};

// --- COMPONENT ---
export default function App() {
  // --- STATE MANAGEMENT ---
  // We use state to keep track of what the user types and the results
  const [textToTranslate, setTextToTranslate] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isLargeScreen = window.innerWidth >= 1024;
  const mainGridStyles = isLargeScreen ? {...styles.mainGrid, ...styles['@media (min-width: 1024px)'].mainGrid} : styles.mainGrid;

  // --- HANDLE TRANSLATION ---
  const handleTranslate = async () => {
    if (!textToTranslate.trim()) {
        alert('Please enter some text to translate.');
        return;
    }
    setIsLoading(true); // Start loading animation
    setTranslatedText(''); // Clear previous translation

    try {
        const response = await fetch('http://localhost:3001/api/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: textToTranslate })
        });

        if (!response.ok) {
            throw new Error('Failed to get translation from backend.');
        }

        const data = await response.json();
        setTranslatedText(data.translation); // Update the UI with the translation

    } catch (error) {
        console.error('Translation error:', error);
        alert('An error occurred during translation.');
    } finally {
        setIsLoading(false); // Stop loading animation
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>SamvaadCop</h1>
        <p style={styles.subtitle}>Powered by BHASHINI</p>
      </header>

      <main style={mainGridStyles}>
        {/* Citizen Panel */}
        <div style={{...styles.card, ...(isLargeScreen ? styles['@media (min-width: 1024px)'].citizenPanel : {})}}>
          <h2 style={styles.cardTitle}>Officer Panel (Input)</h2>
          <p style={styles.label}>For this demo, we will type in English here, and it will be translated to Hindi.</p>

          <div style={{ marginTop: '16px' }}>
            <label htmlFor="incident-report" style={styles.label}>Text to Translate (English):</label>
            <textarea 
              id="incident-report" 
              rows="4" 
              style={styles.textarea}
              value={textToTranslate}
              onChange={(e) => setTextToTranslate(e.target.value)} // Update state on typing
              placeholder="Type something like 'What is your name?'"
            ></textarea>
          </div>
          <button 
            style={styles.buttonPrimary} 
            onClick={handleTranslate} // Trigger translation on click
            disabled={isLoading} // Disable button while loading
          >
            {isLoading ? 'Translating...' : 'Translate to Hindi'}
          </button>
        </div>

        {/* Right Column */}
        <div style={isLargeScreen ? styles['@media (min-width: 1024px)'].rightColumn : {display: 'flex', flexDirection: 'column', gap: '24px'}}>
            {/* Live Conversation */}
            <div style={styles.card}>
                 <h2 style={styles.cardTitle}>Live Conversation</h2>
                 <div style={{...styles.conversationBox, minHeight: '100px'}}>
                    <p><strong style={{color: '#6B4F4B'}}>You typed:</strong> {textToTranslate}</p>
                 </div>
            </div>

            {/* Officer Panel */}
            <div style={styles.card}>
                 <h2 style={styles.cardTitle}>Citizen Panel (Output)</h2>
                 <div>
                    <h3 style={{fontWeight: '500'}}>Received Translation (Hindi):</h3>
                    <div style={{...styles.conversationBox, height: '96px', marginTop: '4px'}}>
                        <p style={{color: '#1E40AF', fontSize: '1.2rem'}}>
                            {isLoading ? 'Loading...' : translatedText || 'Translation will appear here...'}
                        </p>
                    </div>
                 </div>
            </div>
        </div>
      </main>
    </div>
  );
}