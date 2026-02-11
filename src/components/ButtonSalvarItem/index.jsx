import './button-salvar-item.style.css'

export function ButtonSalvarItem ({ children, ...rest }) {
    return <button {...rest} className='btn-salvar-item'>{children}</button>
}