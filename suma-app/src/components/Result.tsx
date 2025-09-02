import React from 'react';

interface ResultProps {
  similarity: number;
  isEqual: boolean;
}

const Result: React.FC<ResultProps> = ({ similarity, isEqual }) => {
  const getColorBySimilarity = (sim: number): string => {
    if (sim >= 80) return '#4caf50';
    if (sim >= 50) return '#ff9800';
    return '#f44336';
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Resultado de la Comparación</h2>
      
      <div style={styles.resultContainer}>
        <div style={styles.similarityContainer}>
          <div style={styles.progressBar}>
            <div 
              style={{
                ...styles.progressFill,
                width: `${similarity}%`,
                backgroundColor: getColorBySimilarity(similarity)
              }}
            ></div>
          </div>
          <p style={styles.similarityText}>
            Porcentaje de similitud: <span style={{ color: getColorBySimilarity(similarity), fontWeight: 'bold' }}>{similarity}%</span>
          </p>
        </div>
        <p style={styles.comparisonText}>
          Las palabras {isEqual ? 
            <span style={styles.equal}>son iguales</span> : 
            <span style={styles.different}>son diferentes</span>}
        </p>
        
        {similarity > 0 && (
          <div style={styles.analysis}>
            <h3 style={styles.analysisTitle}>Análisis:</h3>
            <p style={styles.analysisText}>
              {similarity === 100 
                ? 'Las palabras son idénticas.' 
                : similarity >= 80 
                  ? 'Las palabras son muy similares.' 
                  : similarity >= 50 
                    ? 'Las palabras tienen una similitud moderada.' 
                    : 'Las palabras son bastante diferentes.'}
            </p>
          </div>
        )}
      </div>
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
  resultContainer: {
    padding: '15px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
  },
  similarityContainer: {
    marginBottom: '15px'
  },
  progressBar: {
    height: '20px',
    backgroundColor: '#e0e0e0',
    borderRadius: '10px',
    overflow: 'hidden',
    marginBottom: '10px'
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.5s ease-in-out',
    borderRadius: '10px'
  },
  similarityText: {
    fontSize: '16px',
    color: '#555',
    textAlign: 'center' as const
  },
  comparisonText: {
    fontSize: '16px',
    color: '#555',
    textAlign: 'center' as const,
    marginBottom: '15px'
  },
  equal: {
    color: '#4caf50',
    fontWeight: 'bold'
  },
  different: {
    color: '#f44336',
    fontWeight: 'bold'
  },
  analysis: {
    padding: '10px',
    backgroundColor: '#f0f2f5',
    borderRadius: '5px'
  },
  analysisTitle: {
    color: '#333',
    marginTop: '0',
    fontSize: '16px'
  },
  analysisText: {
    color: '#555',
    margin: '0'
  }
};

export default Result;
