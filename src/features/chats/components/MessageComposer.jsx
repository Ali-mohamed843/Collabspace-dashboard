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
    <div>
      {replyTo ? (
        <div className="mb-2 flex items-center gap-2 rounded-control bg-surface px-4 py-2 text-xs text-gray-600 shadow-card">
          <span className="min-w-0 flex-1 truncate">
            Replying to <span className="font-medium">{replyTo.author.name}</span>: {replyTo.text}
          </span>
          <IconButton label="Cancel reply" icon={X} onClick={onCancelReply} />
        </div>
      ) : null}
      {formError ? (
        <div className="mb-2">
          <FormAlert>{formError}</FormAlert>
        </div>
      ) : null}
      <fetcher.Form
        ref={formRef}
        method="post"
        encType="multipart/form-data"
        className="flex items-center gap-3"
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
        <div className="flex h-12 flex-1 items-center gap-1 rounded-card border border-gray-100 bg-surface pr-1.5 pl-4 shadow-card focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-100">
          <label className="flex-1">
            <span className="sr-only">Message</span>
            <input
              name="message"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={fileName ? `Add a note to ${fileName}` : 'Write a message'}
              autoComplete="off"
              maxLength={5000}
              className="h-10 w-full bg-transparent text-sm placeholder:text-gray-500 focus:outline-none"
            />
          </label>
          <IconButton
            label={fileName ? `Attached ${fileName}. Choose another file` : 'Attach a file'}
            icon={Paperclip}
            onClick={() => fileRef.current?.click()}
            className={fileName ? 'text-brand-600' : undefined}
          />
        </div>
        <button
          type="submit"
          aria-label="Send message"
          disabled={!canSend}
          className="grid size-12 shrink-0 place-items-center rounded-card bg-brand-500 text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
        >
          <Send className="size-4" aria-hidden="true" />
        </button>
      </fetcher.Form>
    </div>
  )
}
