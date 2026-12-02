import { useLanguage } from '../../i18n'
import { ChangeEvent, FormEvent, useState } from 'react'
import { authenticate } from '../../services/efoodApi'
import {
    Button,
    ButtonsContainer,
    CheckoutError,
    FieldGroup,
    Label,
    Subtitle,
    Title,
} from '../Payment/styles'

type Props = {
    initialError?: string
    onAuthenticated: () => void
    onBack: () => void
}

const AuthStep = ({ initialError, onAuthenticated, onBack }: Props) => {
    const { t } = useLanguage()
    const [register, setRegister] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [authError, setAuthError] = useState('')
    const [busy, setBusy] = useState(false)

    const signIn = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (busy) return
        setBusy(true)
        setAuthError('')

        try {
            await authenticate(username.trim(), password, register)
            setPassword('')
            onAuthenticated()
        } catch (error) {
            setAuthError(
                error instanceof Error
                    ? error.message
                    : 'Não foi possível acessar sua conta. Tente novamente.',
            )
        } finally {
            setBusy(false)
        }
    }

    return (
        <section aria-label={t("Identificação para pedido simulado")}>
            <Title>{register ? t("Criar conta de demonstração") : t("Entrar na sua conta")}</Title>
            <Subtitle>
                {register
                    ? t("Cadastre um usuário novo neste Efood. Use uma senha exclusiva para testar o pedido.")
                    : t("Entre com um usuário já cadastrado neste Efood. Se é sua primeira visita, escolha Cadastre-se.")}
            </Subtitle>

            {(authError || initialError) && (
                <CheckoutError role="alert">
                    <strong>{t("Não foi possível continuar")}</strong>
                    <span>{t(authError || initialError || '')}</span>
                </CheckoutError>
            )}

            <form onSubmit={signIn}>
                <FieldGroup>
                    <Label htmlFor="checkout-username">{t("Usuário")}</Label>
                    <input
                        id="checkout-username"
                        name="username"
                        value={username}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                        autoComplete="username"
                        required
                        maxLength={150}
                        disabled={busy}
                    />
                </FieldGroup>
                <FieldGroup>
                    <Label htmlFor="checkout-password">{t("Senha")}</Label>
                    <input
                        id="checkout-password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                        autoComplete={register ? 'new-password' : 'current-password'}
                        aria-describedby={register ? 'password-help' : undefined}
                        required
                        minLength={register ? 10 : undefined}
                        maxLength={128}
                        disabled={busy}
                    />
                </FieldGroup>
                {register && (
                    <Subtitle id="password-help">
                        {t("Use pelo menos 10 caracteres. Evite senhas comuns e dados parecidos com seu usuário.")}
                    </Subtitle>
                )}
                <ButtonsContainer>
                    <Button type="submit" disabled={busy}>
                        {busy ? t("Verificando...") : register ? t("Criar conta e continuar") : t("Entrar e continuar")}
                    </Button>
                    <Button
                        type="button"
                        $secondary
                        disabled={busy}
                        onClick={() => {
                            setRegister((value) => !value)
                            setAuthError('')
                        }}
                    >
                        {register ? t("Já tem conta? Entrar") : t("Primeira vez? Cadastre-se")}
                    </Button>
                </ButtonsContainer>
            </form>

            <ButtonsContainer>
                <Button type="button" $secondary onClick={onBack} disabled={busy}>
                    {t("Voltar ao carrinho")}
                </Button>
            </ButtonsContainer>
        </section>
    )
}

export default AuthStep
