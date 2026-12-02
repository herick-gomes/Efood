import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react'
import { LanguageProvider, readLanguage, translate } from './i18n'
import LanguageSelector from './components/LanguageSelector'
import { useLanguage } from './i18n'

function Sample() {
    const { t } = useLanguage()
    return <><LanguageSelector /><h1>{t('Descubra restaurantes')}</h1></>
}

beforeEach(() => localStorage.clear())

test('defaults to EN-US and persists PT-BR and ES', () => {
    expect(readLanguage()).toBe('en-US')
    const view = render(<LanguageProvider><Sample /></LanguageProvider>)
    expect(screen.getByText('Discover restaurants')).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Language / Idioma'), { target: { value: 'pt-BR' } })
    expect(screen.getByText('Descubra restaurantes')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('pt-BR')
    fireEvent.change(screen.getByLabelText('Language / Idioma'), { target: { value: 'es' } })
    expect(screen.getByText('Descubre restaurantes')).toBeInTheDocument()
    view.unmount()
    render(<LanguageProvider><Sample /></LanguageProvider>)
    expect(screen.getByText('Descubre restaurantes')).toBeInTheDocument()
})

test('translates checkout and preserves interpolated data', () => {
    expect(translate('en-US', 'Confirmar pedido simulado')).toBe('Confirm simulated order')
    expect(translate('es', 'Campo obrigatório')).toBe('Campo obligatorio')
    expect(translate('pt-BR', 'Remover {name} do carrinho', { name: 'Pizza' })).toBe('Remover Pizza do carrinho')
    expect(translate('en-US', '{count} itens no carrinho', { count: 2 })).toBe('2 items in cart')
})
