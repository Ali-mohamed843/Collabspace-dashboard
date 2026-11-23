import { ROUTES } from '@/app/routes'
import { ConfirmAction } from '@/components/ui'

const LINK = 'font-medium text-gray-500 hover:text-brand-600'

export function MessageActions({ message, chatId, onReply, onEdit }) {
  return (
    <span className="flex items-center gap-2 opacity-100 transition-opacity lg:opacity-0 lg:group-focus-within:opacity-100 lg:group-hover:opacity-100">
      <button type="button" className={LINK} onClick={() => onReply(message)}>
        Reply
      </button>
      {message.mine ? (
        <>
          <button type="button" className={LINK} onClick={() => onEdit(message)}>
            Edit
          </button>
          <ConfirmAction
            label="Delete message"
            title="Delete message?"
            description="This message will be removed from the chat for everyone."
            action={ROUTES.chat(chatId)}
            fields={{ intent: 'delete', messageId: message.id }}
          />
        </>
      ) : null}
    </span>
  )
}
