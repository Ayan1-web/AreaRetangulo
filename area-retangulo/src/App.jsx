import { useState } from 'react';
import './App.css';

function App() {
  const [ambiente, setAmbiente] = useState('');
  const [comprimento, setComprimento] = useState('');
  const [largura, setLargura] = useState('');

  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');

  const calcularArea = (e) => {
    e.preventDefault();
    setErro('');
    setResultado(null);

    // Validação do nome do ambiente
    if (!ambiente.trim()) {
      setErro('Por favor, informe o nome do ambiente.');
      return;
    }

    // Tratamento de vírgula para ponto e conversão numérica
    const compNum = parseFloat(comprimento.replace(',', '.'));
    const largNum = parseFloat(largura.replace(',', '.'));

    // Validação de números válidos e maiores que zero
    if (isNaN(compNum) || compNum <= 0) {
      setErro('O comprimento deve ser um número maior que zero.');
      return;
    }

    if (isNaN(largNum) || largNum <= 0) {
      setErro('A largura deve ser um número maior que zero.');
      return;
    }

    // Cálculo da Área (comprimento x largura)
    const area = compNum * largNum;

    setResultado({
      ambiente: ambiente.trim(),
      comprimento: compNum,
      largura: largNum,
      area: area.toFixed(2)
    });
  };

  const limparFormulario = () => {
    setAmbiente('');
    setComprimento('');
    setLargura('');
    setResultado(null);
    setErro('');
  };

  return (
    <div className="container">
      <header>
        <h1>Calculadora de Pisos</h1>
        <p>Cálculo de Área para Orçamentos</p>
      </header>

      <form onSubmit={calcularArea} className="form-area">
        <div className="campo">
          <label htmlFor="ambiente">Nome do Ambiente:</label>
          <input
            id="ambiente"
            type="text"
            placeholder="Ex: Sala de Estar"
            value={ambiente}
            onChange={(e) => setAmbiente(e.target.value)}
          />
        </div>

        <div className="grid-dimensoes">
          <div className="campo">
            <label htmlFor="comprimento">Comprimento (m):</label>
            <input
              id="comprimento"
              type="text"
              placeholder="Ex: 5.5"
              value={comprimento}
              onChange={(e) => setComprimento(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="largura">Largura (m):</label>
            <input
              id="largura"
              type="text"
              placeholder="Ex: 4.0"
              value={largura}
              onChange={(e) => setLargura(e.target.value)}
            />
          </div>
        </div>

        <div className="botoes">
          <button type="submit" className="btn-calcular">
            Calcular Área
          </button>
          <button type="button" onClick={limparFormulario} className="btn-limpar">
            Limpar
          </button>
        </div>
      </form>

      {erro && <div className="mensagem-erro">{erro}</div>}

      {resultado && (
        <div className="card-resultado">
          <h2>Ambiente: {resultado.ambiente}</h2>
          
          <div className="detalhes-calculo">
            <p><strong>Valores utilizados:</strong></p>
            <ul>
              <li>Comprimento: {resultado.comprimento} m</li>
              <li>Largura: {resultado.largura} m</li>
            </ul>
          </div>

          <div className="resultado-final">
            <span>Área Total:</span>
            <strong>{resultado.area} m²</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;