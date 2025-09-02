import React, { useState } from 'react';

interface BinarioProps {
  onSimilarity: (similarity: number, isEqual: boolean) => void;
}

const Binario: React.FC<BinarioProps> = ({ onSimilarity }) => {
  const [word1, setWord1] = useState<string>('');
  const [word2, setWord2] = useState<string>('');

  // Función para calcular similitud entre palabras
  const calculateSimilarity = (str1: string, str2: string): number => {
    if (str1 === str2) return 100;
    
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    // Si una palabra está vacía
    if (longer.length === 0) return 100;
    
    // Calcular distancia de Levenshtein
    const distance = levenshteinDistance(str1, str2);
    
    // Calcular porcentaje de similitud
    return Math.round((1 - distance / longer.length) * 100);
  };

  // Algoritmo de distancia de Levenshtein
  const levenshteinDistance = (str1: string, str2: string): number => {
    const track = Array(str2.length + 1).fill(null).map(() =>
      Array(str1.length + 1).fill(null));
    
    for (let i = 0; i <= str1.length; i += 1) {
      track[0][i] = i;
    }
    
    for (let j = 0; j <= str2.length; j += 1) {
      track[j][0] = j;
    }
    
    for (let j = 1; j <= str2.length; j += 1) {
      for (let i = 1; i <= str1.length; i += 1) {
        const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
        track[j][i] = Math.min(
          track[j][i - 1] + 1, // eliminación
          track[j - 1][i] + 1, // inserción
          track[j - 1][i - 1] + indicator, // sustitución
        );
      }
    }
    
    return track[str2.length][str1.length];
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const sim = calculateSimilarity(word1, word2);
    const equal = word1 === word2;
    onSimilarity(sim, equal);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Comparador Binario de Palabras</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Primera palabra:</label>
          <input
            type="text"
            value={word1}
            onChange={(e) => setWord1(e.target.value)}
            style={styles.input}
            placeholder="Escribe la primera palabra"
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Segunda palabra:</label>
          <input
            type="text"
            value={word2}
            onChange={(e) => setWord2(e.target.value)}
            style={styles.input}
            placeholder="Escribe la segunda palabra"
          />
        </div>
        <button type="submit" style={styles.button}>
          Comparar Palabras
        </button>
      </form>
    </div>
  );
};

// Estilos para el componente
const styles = {
  container: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    maxWidth: '500px',
    margin: '20px auto',
    fontFamily: 'Arial, sans-serif'
  },
  title: {
    textAlign: 'center' as const,
    color: '#333',
    marginBottom: '20px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '5px'
  },
  label: {
    fontWeight: 'bold',
    color: '#555'
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px'
  },
  button: {
    padding: '12px',
    backgroundColor: '#2196f3',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    marginTop: '10px'
  }
};

export default Binario;