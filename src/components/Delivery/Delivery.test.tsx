import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import Delivery from './index'

test('sample data can be filled and submitted without personal details', async () => {
    const onContinue = jest.fn()
    render(<Delivery onBack={jest.fn()} onContinue={onContinue} />)
    fireEvent.click(screen.getByRole('button', { name: 'Preencher com dados fictícios' }))
    expect((screen.getByLabelText('Nome de quem recebe') as HTMLInputElement).value).toBe('Demo Customer')
    expect((screen.getByLabelText('CEP') as HTMLInputElement).value).toBe('00000-000')
    fireEvent.click(screen.getByRole('button', { name: 'Continuar', exact: true }))
    await waitFor(() => expect(onContinue).toHaveBeenCalledWith({
        receiver: 'Demo Customer',
        address: 'Example Street',
        city: 'Example City',
        zipCode: '00000-000',
        number: '10',
        complement: 'Demo only',
    }))
})
