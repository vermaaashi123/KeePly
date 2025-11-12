"use client"

import { useRef, useEffect } from "react"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export default function RichTextEditor({ value, onChange, disabled }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const isInitialized = useRef(false)

  useEffect(() => {
    if (editorRef.current && !isInitialized.current) {
      editorRef.current.innerHTML = value
      isInitialized.current = true
    }
  }, [value])

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1 p-2 border rounded-t-md bg-muted border-b-0">
        <button
          type="button"
          onClick={() => applyFormat("bold")}
          className="p-2 hover:bg-background rounded text-sm font-bold"
          title="Bold"
          disabled={disabled}
        >
          B
        </button>
        <button
          type="button"
          onClick={() => applyFormat("italic")}
          className="p-2 hover:bg-background rounded text-sm italic"
          title="Italic"
          disabled={disabled}
        >
          I
        </button>
        <button
          type="button"
          onClick={() => applyFormat("underline")}
          className="p-2 hover:bg-background rounded text-sm underline"
          title="Underline"
          disabled={disabled}
        >
          U
        </button>
        <div className="w-px bg-border mx-1" />
        <button
          type="button"
          onClick={() => applyFormat("insertUnorderedList")}
          className="p-2 hover:bg-background rounded text-sm"
          title="Bullet List"
          disabled={disabled}
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => applyFormat("createLink", prompt("Enter URL:") || "")}
          className="p-2 hover:bg-background rounded text-sm text-blue-600"
          title="Link"
          disabled={disabled}
        >
          Link
        </button>
        <div className="w-px bg-border mx-1" />
        <button
          type="button"
          onClick={() => applyFormat("removeFormat")}
          className="p-2 hover:bg-background rounded text-sm text-xs"
          title="Clear Formatting"
          disabled={disabled}
        >
          Clear
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable={!disabled}
        onInput={handleInput}
        className="min-h-64 p-4 border rounded-b-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        style={{ userSelect: "text" }}
      />
    </div>
  )
}
