import { useState } from 'react'
import { logout } from '../../services/efoodApi'
import {
    Button,
    ButtonsContainer,
    CheckoutError,
    PriceBox,
    PriceLabel,
    PriceValue,
    Subtitle,
    Title,
} from './styles'

type Props = {
    total: number
    isLoading: boolean
    error: string
    onBack: () => void
    onChangeAccount: () => void
    onSubmitPayment: () => void | Promise<void>
}

const Payment = ({
    total,
    isLoading,
    error,
    onBack,
    onChangeAccount,
    onSubmitPayment,
}: Props) => {
    const [changingAccount, setChangingAccount] = useState(false)
    const busy = isLoading || changingAccount

    const changeAccount = async () => {
        setChangingAccount(true)
        try {
            await logout()
        } catch {
            // Even if revocation fails, logout clears the local in-memory session.
        } finally {
            onChangeAccount()
            setChangingAccount(false)
        }
    }

    return (
        <section aria-label="Revisão do pedido simulado">
            <Title>Revise seu pedido</Title>
            <Subtitle>
                Esta compra é uma demonstração. Nenhum pagamento será cobrado e
                nenhuma entrega real será realizada. Não informe dados de cartão.
            </Subtitle>
            <PriceBox>
                <PriceLabel>Total estimado</PriceLabel>
                <PriceValue>
                    {total.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                    })}
                </PriceValue>
            </PriceBox>
            <Subtitle>
                A API verifica o preço e a disponibilidade antes de registrar o pedido.
                O valor final será exibido após a confirmação.
            </Subtitle>
            {error && (
                <CheckoutError role="alert">
                    <strong>Não foi possível concluir o pedido</strong>
                    <span>{error}</span>
                </CheckoutError>
            )}
            <ButtonsContainer>
                <Button type="button" onClick={onSubmitPayment} disabled={busy}>
                    {isLoading ? 'Registrando pedido...' : 'Confirmar pedido simulado'}
                </Button>
                <Button type="button" $secondary onClick={onBack} disabled={busy}>
                    Voltar ao endereço
                </Button>
                <Button
                    type="button"
                    $secondary
                    onClick={changeAccount}
                    disabled={busy}
                >
                    {changingAccount ? 'Saindo...' : 'Trocar conta'}
                </Button>
            </ButtonsContainer>
        </section>
    )
}

export default Payment
