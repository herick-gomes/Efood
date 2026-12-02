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
        <section aria-label="Identificação para pedido simulado">
            <Title>{register ? 'Criar conta de demonstração' : 'Entrar na sua conta'}</Title>
            <Subtitle>
                {register
                    ? 'Cadastre um usuário novo neste Efood. Use uma senha exclusiva para testar o pedido.'
                    : 'Entre com um usuário já cadastrado neste Efood. Se é sua primeira visita, escolha Cadastre-se.'}
            </Subtitle>

            {(authError || initialError) && (
                <CheckoutError role="alert">
                    <strong>Não foi possível continuar</strong>
                    <span>{authError || initialError}</span>
                </CheckoutError>
            )}

            <form onSubmit={signIn}>
                <FieldGroup>
                    <Label htmlFor="checkout-username">Usuário</Label>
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
                    <Label htmlFor="checkout-password">Senha</Label>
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
                        Use pelo menos 10 caracteres. Evite senhas comuns e dados parecidos com seu usuário.
                    </Subtitle>
                )}
                <ButtonsContainer>
                    <Button type="submit" disabled={busy}>
                        {busy ? 'Verificando...' : register ? 'Criar conta e continuar' : 'Entrar e continuar'}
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
                        {register ? 'Já tem conta? Entrar' : 'Primeira vez? Cadastre-se'}
                    </Button>
                </ButtonsContainer>
            </form>

            <ButtonsContainer>
                <Button type="button" $secondary onClick={onBack} disabled={busy}>
                    Voltar ao carrinho
                </Button>
            </ButtonsContainer>
        </section>
    )
}

export default AuthStep
