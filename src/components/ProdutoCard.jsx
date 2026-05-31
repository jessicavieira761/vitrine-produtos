import Botao from "./Botao";
import Selo from "./Selo";
import Card from "./Card";      // importei o Card generico

function ProdutoCard({produto}) {
// toLocaleString formata o número como moeda brasileira: R$ 1.299,90
    const {nome, preco, freteGratis} = produto;
    const valor = preco.toLocaleString("pt-BR", {
        style: "currency", currency: "BRL",
    });
    return (
        <Card>
            <h3>{nome}</h3>
            <p className="preco">{valor}</p>
        
            {/* Renderização condicional: o selo só aparece se */}
            {/* freteGratis for true. O && significa "E então mostre". */}
            {freteGratis && <Selo texto="Frete grátis" cor="verde"/>}
            <Botao texto="Comprar" cor="verde" />
        </Card>
    );
}
export default ProdutoCard;