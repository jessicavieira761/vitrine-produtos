import ProdutoCard from "./ProdutoCard";

const produtos = [
    { id: 1, nome: "Notebook", preco: 3499.9, emoji: "💻", freteGratis: true },
    { id: 2, nome: "Fone", preco: 199.9,emoji: "🎧" , freteGratis: false },
    { id: 3, nome: "Teclado Mecânico", preco: 349.00, emoji: "⌨️", freteGratis: true },
    { id: 4, nome: "Mouse Gamer", preco: 129.90, emoji: "🖱️", freteGratis: false },
];

function Vitrine() {
    return (
        <section className="lista-produtos">
            {produtos.map((prod) => (
                <ProdutoCard key={prod.id} produto={prod} />
            ))}
        </section>
    );
}
export default Vitrine;