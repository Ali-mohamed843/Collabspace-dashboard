import { useRef, useState } from 'react'
import { Paperclip, Send, X } from 'lucide-react'
import { FormAlert, IconButton, useSubmitFetcher } from '@/components/ui'

export function MessageComposer({ replyTo, onCancelReply }) {
  const formRef = useRef(null)
  const fileRef = useRef(null)
  const [text, setText] = useState('')
  const [fileName, setFileName] = useState('')
  const { fetcher, pending, formError } = useSubmitFetcher({
    onSuccess: () => {
      setText('')
      setFileName('')
      formRef.current?.reset()
      onCancelReply()
    },
  })
  const canSend = (text.trim().length > 0 || fileName !== '') && !pending

  return (
    <div className="border-t border-gray-100">
      {replyTo ? (
        <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 text-xs text-gray-600">
          <span className="min-w-0 flex-1 truncate">
            Replying to <span className="font-medium">{replyTo.author.name}</span>: {replyTo.text}
          </span>
          <IconButton label="Cancel reply" icon={X} onClick={onCancelReply} />
        </div>
      ) : null}
      {formError ? (
        <div className="px-3 pt-3">
          <FormAlert>{formError}</FormAlert>
        </div>
      ) : null}
      <fetcher.Form
        ref={formRef}
        method="post"
        encType="multipart/form-data"
        className="flex items-center gap-2 p-3"
      >
        <input type="hidden" name="intent" value="send" />
        {replyTo ? <input type="hidden" name="parentId" value={replyTo.id} /> : null}
        <input
          ref={fileRef}
          type="file"
          name="file"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')}
        />
        <IconButton
          label={fileName ? `Attached ${fileName}. Choose another file` : 'Attach a file'}
          icon={Paperclip}
          onClick={() => fileRef.current?.click()}
          className={fileName ? 'text-brand-600' : undefined}
        />
        <label className="flex-1">
          <span className="sr-only">Message</span>
          <input
            name="message"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={fileName ? `Add a note to ${fileName}` : 'Write a message'}
            autoComplete="off"
            maxLength={5000}
            className="h-10 w-full rounded-control border border-gray-200 bg-surface px-3 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
          />
        </label>
        <button
          type="submit"
          aria-label="Send message"
          disabled={!canSend}
          className="grid size-10 place-items-center rounded-control bg-brand-500 text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
        >
          <Send className="size-4" aria-hidden="true" />
        </button>
      </fetcher.Form>
    </div>
  )
}
