import './empty-state.style.css'

export function EmptyState() {
    return (
        <section className='empty-state'>
            <p>Nenhum jogo sendo jogado, adicione para começar!</p>
            <img src="/empty.png" alt="imagem de um arquivo vazio" />
        </section>
    )
}