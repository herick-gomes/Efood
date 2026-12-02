import { fireEvent, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import reducer from '../../store/reducers/cart'
import ProfileHeader from './index'

jest.mock('../Cart', () => ({
    __esModule: true,
    default: ({ isOpen, onClose }: any) =>
        isOpen ? (
            <div role="dialog" aria-label="Carrinho de compras">
                <button onClick={onClose}>Fechar carrinho</button>
            </div>
        ) : null,
}))

test('restaurant header keeps navigation, logo and cart available', () => {
    const store = configureStore({
        reducer: { cart: reducer },
        preloadedState: { cart: { items: [] } },
    })

    render(
        <Provider store={store}>
            <MemoryRouter initialEntries={['/perfil/3']}>
                <ProfileHeader />
            </MemoryRouter>
        </Provider>,
    )

    expect(screen.getByRole('link', { name: 'Voltar aos restaurantes' }).getAttribute('href')).toBe('/')
    expect(screen.getByRole('link', { name: 'Efood — página inicial' })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: '0 itens no carrinho' }))
    expect(screen.getByRole('dialog', { name: 'Carrinho de compras' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Fechar carrinho' }))
    expect(screen.queryByRole('dialog', { name: 'Carrinho de compras' })).toBeNull()
})
