import { useLanguage } from '../../i18n'
import { Formik } from 'formik'
import * as Yup from 'yup'
import InputMask from 'react-input-mask'

import {
    Button,
    ButtonsContainer,
    ErrorMessage,
    FieldGroup,
    Form,
    Input,
    Label,
    Row,
    Subtitle,
    Title
} from './styles'

export type DeliveryData = {
    receiver: string
    address: string
    city: string
    zipCode: string
    number: string
    complement: string
}

const demoDelivery: DeliveryData = {
    receiver: 'Demo Customer',
    address: 'Example Street',
    city: 'Example City',
    zipCode: '00000-000',
    number: '10',
    complement: 'Demo only'
}

type Props = {
    onBack: () => void
    onContinue: (deliveryData: DeliveryData) => void
    initialData?: DeliveryData | null
}

const Delivery = ({ onBack, onContinue, initialData }: Props) => {
    const { t } = useLanguage()
    const initialValues: DeliveryData = initialData || {
        receiver: '',
        address: '',
        city: '',
        zipCode: '',
        number: '',
        complement: ''
    }

    const validationSchema = Yup.object({
        receiver: Yup.string()
            .min(3, 'Informe um nome válido')
            .required('Campo obrigatório'),

        address: Yup.string()
            .min(5, 'Informe um endereço válido')
            .required('Campo obrigatório'),

        city: Yup.string()
            .min(2, 'Informe uma cidade válida')
            .required('Campo obrigatório'),

        zipCode: Yup.string()
            .matches(/^\d{5}-\d{3}$/, 'Informe um CEP válido')
            .required('Campo obrigatório'),

        number: Yup.string()
            .matches(/^\d+$/, 'Use apenas números')
            .required('Campo obrigatório'),

        complement: Yup.string()
    })

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => onContinue(values)}
        >
            {({ errors, touched, values, handleChange, handleBlur, setValues }) => (
                <Form>
                    <Title>{t("Dados de entrega")}</Title>

                    <Subtitle>
                        {t("Informe um endereço fictício para simular a entrega.")}
                    </Subtitle>

                    <Button type="button" $secondary onClick={() => void setValues(demoDelivery)} style={{ marginBottom: 20 }}>
                        {t("Preencher com dados fictícios")}
                    </Button>

                    <FieldGroup>
                        <Label htmlFor="receiver">{t("Nome de quem recebe")}</Label>

                        <Input
                            id="receiver"
                            name="receiver"
                            placeholder={t("Nome completo")}
                            autoComplete="off"
                            value={values.receiver}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            $hasError={Boolean(errors.receiver && touched.receiver)}
                        />

                        {errors.receiver && touched.receiver && (
                            <ErrorMessage>{t(errors.receiver)}</ErrorMessage>
                        )}
                    </FieldGroup>

                    <FieldGroup>
                        <Label htmlFor="address">{t("Endereço")}</Label>

                        <Input
                            id="address"
                            name="address"
                            placeholder={t("Rua ou avenida")}
                            autoComplete="off"
                            value={values.address}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            $hasError={Boolean(errors.address && touched.address)}
                        />

                        {errors.address && touched.address && (
                            <ErrorMessage>{t(errors.address)}</ErrorMessage>
                        )}
                    </FieldGroup>

                    <FieldGroup>
                        <Label htmlFor="city">{t("Cidade")}</Label>

                        <Input
                            id="city"
                            name="city"
                            placeholder={t("Cidade")}
                            autoComplete="off"
                            value={values.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            $hasError={Boolean(errors.city && touched.city)}
                        />

                        {errors.city && touched.city && (
                            <ErrorMessage>{t(errors.city)}</ErrorMessage>
                        )}
                    </FieldGroup>

                    <Row>
                        <FieldGroup>
                            <Label htmlFor="zipCode">{t("CEP")}</Label>

                            <InputMask
                                id="zipCode"
                                name="zipCode"
                                mask="99999-999"
                                placeholder="00000-000"
                                autoComplete="off"
                                value={values.zipCode}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={
                                    errors.zipCode && touched.zipCode ? 'input-error' : ''
                                }
                            />

                            {errors.zipCode && touched.zipCode && (
                                <ErrorMessage>{t(errors.zipCode)}</ErrorMessage>
                            )}
                        </FieldGroup>

                        <FieldGroup>
                            <Label htmlFor="number">{t("Número")}</Label>

                            <Input
                                id="number"
                                name="number"
                                placeholder="123"
                                inputMode="numeric"
                                value={values.number}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                $hasError={Boolean(errors.number && touched.number)}
                            />

                            {errors.number && touched.number && (
                                <ErrorMessage>{t(errors.number)}</ErrorMessage>
                            )}
                        </FieldGroup>
                    </Row>

                    <FieldGroup>
                        <Label htmlFor="complement">{t("Complemento")}</Label>

                        <Input
                            id="complement"
                            name="complement"
                            placeholder={t("Apartamento, bloco, referência... (opcional)")}
                            autoComplete="off"
                            value={values.complement}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                    </FieldGroup>

                    <ButtonsContainer>
                        <Button type="submit">{t("Continuar")}</Button>

                        <Button type="button" $secondary onClick={onBack}>
                            {t("Voltar ao carrinho")}
                        </Button>
                    </ButtonsContainer>
                </Form>
            )}
        </Formik>
    )
}

export default Delivery