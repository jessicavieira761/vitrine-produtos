import React from 'react';

function Rodape(props) {
  return (
    <footer style={styles.footer}>
      <p>&copy; {props.ano} - Desenvolvido por {props.nome}</p>
      <p style={styles.subtext}>Análise e Desenvolvimento de Sistemas | IFES</p>
    </footer>
  );
}

// Uma forma rápida de dar um estilo básico para o rodapé não ficar colado
const styles = {
  footer: {
    backgroundColor: '#333',
    color: '#fff',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: '2rem',
    width: '100%',
  },
  subtext: {
    fontSize: '0.85rem',
    color: '#aaa',
    marginTop: '0.5rem',
  }
};

export default Rodape;