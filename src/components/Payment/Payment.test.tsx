import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import Payment from './index'
import { logout } from '../../services/efoodApi'

jest.mock('../../services/efoodApi', () => ({
    logout: jest.fn(),
}))

beforeEach(() => {
    jest.clearAllMocks()
    ;(logout as jest.Mock).mockResolvedValue(undefined)
})

test('review is separate from login and does not collect payment cards', () => {
    const submit = jest.fn()
    render(
        <Payment
            total={25.5}
            isLoading={false}
            error=""
            onBack={jest.fn()}
            onChangeAccount={jest.fn()}
            onSubmitPayment={submit}
        />,
    )
    expect(screen.queryByLabelText(/card|cvv|senha|usuário/i)).toBeNull()
    expect(screen.getByText('R$ 25,50')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar pedido simulado' }))
    expect(submit).toHaveBeenCalledTimes(1)
})

test('can change accounts without closing the checkout', async () => {
    const changeAccount = jest.fn()
    render(
        <Payment
            total={10}
            isLoading={false}
            error=""
            onBack={jest.fn()}
            onChangeAccount={changeAccount}
            onSubmitPayment={jest.fn()}
        />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Trocar conta' }))
    await waitFor(() => expect(changeAccount).toHaveBeenCalledTimes(1))
    expect(logout).toHaveBeenCalledTimes(1)
})
