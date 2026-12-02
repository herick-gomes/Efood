import { useLanguage } from '../../i18n'
import {
    ActionButton,
    Description,
    Spinner,
    StateContainer,
    Title
} from './styles'

type Props = {
    title: string
    description: string
    loading?: boolean
    actionLabel?: string
    onAction?: () => void
}

const StatusState = ({
    title,
    description,
    loading = false,
    actionLabel,
    onAction
}: Props) => {
    const { t } = useLanguage()
    return (
    <StateContainer>
        {loading && <Spinner aria-hidden="true" />}

        <Title>{t(title)}</Title>

        <Description>{t(description)}</Description>

        {!loading && actionLabel && onAction && (
            <ActionButton type="button" onClick={onAction}>
                {t(actionLabel)}
            </ActionButton>
        )}
    </StateContainer>
    )
}

export default StatusState