import styles from "./Comanda.module.css";

function Comanda({ pedidos }) {
  // Lógica do valor total ficará aqui
  const valorTotal = pedidos.reduce((acc, item) => {
    return acc + (item.precoUnitario * item.quantidade);
  }, 0);

  const taxaServico = valorTotal * 0.10; // Calcula 10% do valor total

  const valorComTaxa = valorTotal + taxaServico; // Valor total com a taxa de serviço

  return (
    <div className={styles.recibo}>
        <div className={styles.cabecalho}>
        <h2>🧾 Resumo do Pedido</h2>
        <p>Mesa 04 - Atendente: João</p>
      </div>
       <ul className={styles.lista}>
        {/* Usando .map() para exibir cada item da lista */}
        {pedidos.map((item) => {
          const subtotal = item.precoUnitario * item.quantidade;
          
          return (
            <li key={item.id} className={styles.itemLista}>
              <div className={styles.nomeQuantidade}>
                <span>{item.quantidade}x</span>
                <span>{item.nome}</span>
              </div>
              {/* O .toFixed(2) garante que mostre sempre 2 casas decimais (ex: 25.50) */}
              <span>R$ {subtotal.toFixed(2)}</span>
            </li>
          );
        })}
      </ul>
      <hr className={styles.linhaDivisoria} />
      
      <div className={styles.itemLista}>
        <span>Taxa de Serviço (10%):</span>
        <span >R$ {taxaServico.toFixed(2)}</span>
      </div>

      <div className={styles.totalDiv}>
        <span>Total a Pagar:</span>
        <span className={styles.valorTotal}>R$ {valorComTaxa.toFixed(2)}</span>
      </div>
 </div>
    
  );
}

export default Comanda;
