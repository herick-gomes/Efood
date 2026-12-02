import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import AuthStep from './index'
import { authenticate } from '../../services/efoodApi'

jest.mock('../../services/efoodApi', () => ({
    authenticate: jest.fn(),
}))

beforeEach(() => {
    jest.clearAllMocks()
})

test('signing in advances to the delivery step', async () => {
    ;(authenticate as jest.Mock).mockResolvedValue(undefined)
    const onAuthenticated = jest.fn()
    render(<AuthStep onAuthenticated={onAuthenticated} onBack={jest.fn()} />)
    fireEvent.change(screen.getByLabelText('Usuário'), {
        target: { value: 'cliente-demo' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
        target: { value: 'senha-forte-exclusiva' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar e continuar' }))
    await waitFor(() => expect(onAuthenticated).toHaveBeenCalledTimes(1))
    expect(authenticate).toHaveBeenCalledWith('cliente-demo', 'senha-forte-exclusiva', false)
})

test('registration happens inside the checkout and failures stay visible', async () => {
    ;(authenticate as jest.Mock).mockRejectedValue(new Error('Escolha outra senha.'))
    const onAuthenticated = jest.fn()
    render(<AuthStep onAuthenticated={onAuthenticated} onBack={jest.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Primeira vez? Cadastre-se' }))
    fireEvent.change(screen.getByLabelText('Usuário'), {
        target: { value: 'novo-usuario' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
        target: { value: 'senha-forte-exclusiva' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Criar conta e continuar' }))
    await screen.findByRole('alert')
    expect(screen.getByRole('alert').textContent).toContain('Escolha outra senha.')
    expect(onAuthenticated).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Criar conta e continuar' })).toBeTruthy()
})
