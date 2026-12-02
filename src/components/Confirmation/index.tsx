import { useLanguage } from '../../i18n'
import {
    Button,
    ConfirmationIcon,
    Description,
    OrderCode,
    OrderLabel,
    SuccessCard,
    Title
} from './styles'

type Props = {
    orderId: string
    onFinish: () => void
}

const Confirmation = ({ orderId, onFinish }: Props) => {
    const { t } = useLanguage()
    return (
    <SuccessCard>
        <ConfirmationIcon>✓</ConfirmationIcon>

        <Title>{t("Pedido de demonstração confirmado!")}</Title>

        <Description>
            {t("Seu pedido foi registrado pela API Efood. Nenhum valor foi cobrado e nenhuma entrega real será realizada.")}
        </Description>

        <OrderCode>
            <OrderLabel>{t("Número do pedido")}</OrderLabel>
            <strong>{orderId}</strong>
        </OrderCode>

        <Description>
            {t("Esta demonstração permite testar o fluxo de compra com segurança.")}
        </Description>

        <Button type="button" onClick={onFinish}>
            {t("Voltar ao restaurante")}
        </Button>
    </SuccessCard>
    )
}

export default Confirmation