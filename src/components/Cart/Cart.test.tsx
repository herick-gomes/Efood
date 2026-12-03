import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import reducer from '../../store/reducers/cart'
import Cart from './index'
import { hasSession, placeOrder } from '../../services/efoodApi'

jest.mock('../../services/efoodApi', () => ({
    hasSession: jest.fn(),
    orderPayload: () => ({
        items: [{ product_id: 1, quantity: 1 }],
        delivery: { receiver: 'Demo' },
    }),
    placeOrder: jest.fn(),
}))

jest.mock('../AuthStep', () => ({
    __esModule: true,
    default: ({ onAuthenticated, onBack, initialError }: any) => (
        <>
            <p>Identificação de teste</p>
            <p>{initialError}</p>
            <button onClick={onAuthenticated}>Concluir autenticação teste</button>
            <button onClick={onBack}>Voltar do login teste</button>
        </>
    ),
}))
jest.mock('../Delivery', () => ({
    __esModule: true,
    default: ({ onContinue, onBack, initialData }: any) => (
        <>
            <span>Entrega de teste</span>
            <span>{initialData ? 'Dados preservados' : 'Dados novos'}</span>
            <button onClick={() => onContinue({ receiver: 'Demo' })}>
                Continue test delivery
            </button>
            <button onClick={onBack}>Voltar da entrega teste</button>
        </>
    ),
}))
jest.mock('../Payment', () => ({
    __esModule: true,
    default: ({ onSubmitPayment, onBack, onChangeAccount, error }: any) => (
        <>
            <p role="alert">{error}</p>
            <button onClick={onSubmitPayment}>Submit test order</button>
            <button onClick={onBack}>Voltar da revisão teste</button>
            <button onClick={onChangeAccount}>Trocar conta teste</button>
        </>
    ),
}))

const session = hasSession as jest.Mock
const place = placeOrder as jest.Mock

const renderCart = (onClose = jest.fn()) => {
    const store = configureStore({
        reducer: { cart: reducer },
        preloadedState: {
            cart: {
                items: [
                    {
                        id: 1,
                        nome: 'Bowl',
                        preco: 25.5,
                        descricao: 'Demo',
                        foto: '',
                        porcao: 'One',
                    },
                ],
            },
        },
    })
    render(
        <Provider store={store}>
            <Cart isOpen onClose={onClose} />
        </Provider>,
    )
    return onClose
}

beforeEach(() => {
    jest.clearAllMocks()
    session.mockReturnValue(false)
})

test('identification precedes delivery, and the checkout stays open on backdrop clicks', () => {
    const onClose = renderCart()
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    expect(screen.getByText('Identificação de teste')).toBeTruthy()
    expect(screen.queryByText('Entrega de teste')).toBeNull()

    const dialog = screen.getByRole('dialog')
    fireEvent.click(dialog.parentElement as HTMLElement)
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).not.toHaveBeenCalled()
    expect(screen.getByText('Identificação de teste')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Concluir autenticação teste' }))
    expect(screen.getByText('Entrega de teste')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Continue test delivery' }))
    expect(screen.getByRole('button', { name: 'Submit test order' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Voltar da revisão teste' }))
    expect(screen.getByText('Dados preservados')).toBeTruthy()
})

test('already authenticated customers go directly to the delivery form', () => {
    session.mockReturnValue(true)
    renderCart()
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    expect(screen.getByText('Entrega de teste')).toBeTruthy()
    expect(screen.queryByText('Identificação de teste')).toBeNull()
})

test('retry after a lost response reuses the same idempotency key', async () => {
    Object.defineProperty(global, 'crypto', {
        value: { randomUUID: () => '11111111-1111-4111-8111-111111111111' },
        configurable: true,
    })
    session.mockReturnValue(true)
    place
        .mockRejectedValueOnce(new Error('Network unavailable'))
        .mockResolvedValueOnce({ id: 'saved-order', total: '25.50' })
    renderCart()
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continue test delivery' }))
    fireEvent.click(screen.getByRole('button', { name: 'Submit test order' }))
    await waitFor(() =>
        expect(screen.getByRole('alert').textContent).toContain('Network unavailable'),
    )
    fireEvent.click(screen.getByRole('button', { name: 'Submit test order' }))
    await screen.findByText('Pedido de demonstração confirmado!')
    expect(place.mock.calls[0][1]).toEqual(place.mock.calls[1][1])
    expect(place).toHaveBeenCalledTimes(2)
})

test('switching accounts returns to authentication, preserving delivery data', () => {
    session.mockReturnValue(true)
    renderCart()
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continue test delivery' }))
    fireEvent.click(screen.getByRole('button', { name: 'Trocar conta teste' }))
    expect(screen.getByText('Identificação de teste')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Concluir autenticação teste' }))
    expect(screen.getByRole('button', { name: 'Submit test order' })).toBeTruthy()
})


test('a successful order clears the cart even if confirmation is closed using X', async () => {
    Object.defineProperty(global, 'crypto', {
        value: { randomUUID: () => '11111111-1111-4111-8111-111111111111' },
        configurable: true,
    })
    session.mockReturnValue(true)
    place.mockResolvedValueOnce({ id: 'confirmed-order', total: '25.50' })
    const onClose = renderCart()
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continue test delivery' }))
    fireEvent.click(screen.getByRole('button', { name: 'Submit test order' }))
    await screen.findByText('Pedido de demonstração confirmado!')
    fireEvent.click(screen.getByRole('button', { name: 'Fechar carrinho' }))
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Seu carrinho está vazio')).toBeTruthy()
})

test('closing and reopening checkout after a failed response preserves the retry key', async () => {
    let sequence = 0
    Object.defineProperty(global, 'crypto', {
        value: { randomUUID: () => 'key-' + ++sequence },
        configurable: true,
    })
    session.mockReturnValue(true)
    place.mockRejectedValueOnce(new Error('Network unavailable'))
        .mockResolvedValueOnce({ id: 'saved-order', total: '25.50' })
    renderCart()
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continue test delivery' }))
    fireEvent.click(screen.getByRole('button', { name: 'Submit test order' }))
    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Network unavailable'))
    fireEvent.click(screen.getByRole('button', { name: 'Fechar carrinho' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continuar pedido' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continue test delivery' }))
    fireEvent.click(screen.getByRole('button', { name: 'Submit test order' }))
    await screen.findByText('Pedido de demonstração confirmado!')
    expect(place.mock.calls[0][1]).toEqual(place.mock.calls[1][1])
})
