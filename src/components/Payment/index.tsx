import { useLanguage } from '../../i18n'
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
    const { t, locale } = useLanguage()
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
        <section aria-label={t("Revisão do pedido simulado")}>
            <Title>{t("Revise seu pedido")}</Title>
            <Subtitle>
                {t("Esta compra é uma demonstração. Nenhum pagamento será cobrado e nenhuma entrega real será realizada. Não informe dados de cartão.")}
            </Subtitle>
            <PriceBox>
                <PriceLabel>{t("Total estimado")}</PriceLabel>
                <PriceValue>
                    {total.toLocaleString(locale, {
                        style: 'currency',
                        currency: 'BRL',
                    })}
                </PriceValue>
            </PriceBox>
            <Subtitle>
                {t("A API verifica o preço e a disponibilidade antes de registrar o pedido. O valor final será exibido após a confirmação.")}
            </Subtitle>
            {error && (
                <CheckoutError role="alert">
                    <strong>{t("Não foi possível concluir o pedido")}</strong>
                    <span>{t(error)}</span>
                </CheckoutError>
            )}
            <ButtonsContainer>
                <Button type="button" onClick={onSubmitPayment} disabled={busy}>
                    {isLoading ? t("Registrando pedido...") : t("Confirmar pedido simulado")}
                </Button>
                <Button type="button" $secondary onClick={onBack} disabled={busy}>
                    {t("Voltar ao endereço")}
                </Button>
                <Button
                    type="button"
                    $secondary
                    onClick={changeAccount}
                    disabled={busy}
                >
                    {changingAccount ? t("Saindo...") : t("Trocar conta")}
                </Button>
            </ButtonsContainer>
        </section>
    )
}

export default Payment
