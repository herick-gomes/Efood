import styled from 'styled-components'
import { Language, useLanguage } from '../../i18n'

const Switch = styled.label`
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 8px;
    border-radius: 10px;
    border: 1px solid rgba(230,103,103,.28);
    color: #a63e3e;
    background: rgba(255,255,255,.8);
    font-weight: 700;
    font-size: 12px;
    flex-shrink: 0;
    select { color: inherit; font: inherit; border: 0; background: transparent; cursor: pointer; }
    &:focus-within { outline: 2px solid #a63e3e; outline-offset: 2px; }
    @media(max-width: 480px) { padding: 3px 4px; gap: 2px; font-size: 11px; }
`
export default function LanguageSelector() {
    const { language, setLanguage } = useLanguage()
    return <Switch>
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
        <select aria-label="Language / Idioma" value={language} onChange={e => setLanguage(e.target.value as Language)}>
            <option value="en-US">EN-US</option>
            <option value="pt-BR">PT-BR</option>
            <option value="es">ES</option>
        </select>
    </Switch>
}
