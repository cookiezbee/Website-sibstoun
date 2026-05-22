import * as React from 'react'
import {
  Bold,
  Italic,
  List,
  ListMinus,
  ListOrdered,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from 'lucide-react'

import { formControlDisabledSurfaceClassName } from '../../lib/formControlDisabledSurface'
import { cn } from '../../lib/utils'

export type RichTextEditorProps = {
  label: string
  value: string
  onChange: (html: string) => void
  disabled?: boolean
  resetKey?: number
  noShadow?: boolean
}

type ToolbarButtonProps = {
  onClick: () => void
  disabled?: boolean
  label: string
  title?: string
  children: React.ReactNode
}

const toolbarIconClassName =
  'h-3.5 w-3.5 shrink-0 max-[480px]:h-4 max-[480px]:w-4' as const

function ToolbarButton({ onClick, disabled, label, title: titleProp, children }: ToolbarButtonProps) {
  const title = titleProp ?? label
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={title}
      className={cn(
        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border-main bg-bg-section text-text-main transition-colors',
        'max-[480px]:h-11 max-[480px]:w-11',
        'hover:bg-disabled/45 hover:text-primary',
        'disabled:pointer-events-none disabled:opacity-40',
      )}
    >
      {children}
    </button>
  )
}

function isEditorVisuallyEmpty(html: string): boolean {
  const t = html
    .replace(/<br\s*\/?>/gi, '')
    .replace(/<div><\/div>/gi, '')
    .replace(/<p><\/p>/gi, '')
    .replace(/&nbsp;/gi, ' ')
    .trim()
  return t.length === 0
}

function placeCaretAtEnd(el: HTMLElement) {
  const range = document.createRange()
  range.selectNodeContents(el)
  range.collapse(false)
  const sel = window.getSelection()
  if (!sel) return
  sel.removeAllRanges()
  sel.addRange(range)
}

function findAncestorLi(node: Node, root: HTMLElement): HTMLLIElement | null {
  let n: Node | null = node.nodeType === Node.TEXT_NODE ? node.parentNode : node
  while (n && n !== root) {
    if (n.nodeType === Node.ELEMENT_NODE && (n as Element).tagName === 'LI') {
      return n as HTMLLIElement
    }
    n = n.parentNode
  }
  return null
}

function unwrapCurrentListItem(editor: HTMLElement): boolean {
  const sel = window.getSelection()
  if (!sel?.rangeCount) return false
  const range = sel.getRangeAt(0)
  const li = findAncestorLi(range.commonAncestorContainer, editor)
  if (!li || !editor.contains(li)) return false

  const list = li.parentElement
  if (!list || (list.tagName !== 'UL' && list.tagName !== 'OL')) return false

  const parent = list.parentNode
  if (!parent) return false

  const items = Array.from(list.children) as HTMLLIElement[]
  const idx = items.indexOf(li)
  if (idx === -1) return false

  const leftLis = items.slice(0, idx)
  const rightLis = items.slice(idx + 1)

  const firstMoved = li.firstChild
  const fragment = document.createDocumentFragment()
  while (li.firstChild) {
    fragment.appendChild(li.firstChild)
  }
  li.remove()

  const tag = list.tagName === 'OL' ? 'ol' : 'ul'

  if (leftLis.length === 0 && rightLis.length === 0) {
    parent.insertBefore(fragment, list)
    list.remove()
  } else {
    if (leftLis.length > 0) {
      const ulL = document.createElement(tag)
      for (const n of leftLis) ulL.appendChild(n)
      parent.insertBefore(ulL, list)
    }
    parent.insertBefore(fragment, list)
    if (rightLis.length > 0) {
      const ulR = document.createElement(tag)
      for (const n of rightLis) ulR.appendChild(n)
      parent.insertBefore(ulR, list)
    }
    list.remove()
  }

  editor.focus()
  if (firstMoved?.parentNode) {
    const caret = document.createRange()
    caret.setStart(firstMoved, 0)
    caret.collapse(true)
    sel.removeAllRanges()
    sel.addRange(caret)
  }

  return true
}

function insertListAtRange(editor: HTMLElement, ordered: boolean, range: Range): void {
  const list = document.createElement(ordered ? 'ol' : 'ul')
  const li = document.createElement('li')
  list.appendChild(li)

  if (range.collapsed) {
    li.appendChild(document.createElement('br'))
    range.insertNode(list)
  } else {
    const extracted = range.extractContents()
    li.appendChild(extracted)
    if (li.childNodes.length === 0) {
      li.appendChild(document.createElement('br'))
    }
    range.insertNode(list)
  }

  editor.focus()
  const sel = window.getSelection()
  if (!sel) return
  const caret = document.createRange()
  caret.selectNodeContents(li)
  caret.collapse(false)
  sel.removeAllRanges()
  sel.addRange(caret)
}

export function RichTextEditor({
  label,
  value,
  onChange,
  disabled,
  resetKey = 0,
  noShadow = false,
}: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement>(null)
  const labelId = React.useId()
  const savedRangeRef = React.useRef<Range | null>(null)
  const lastResetKeyRef = React.useRef(resetKey)

  const captureSelection = React.useCallback(() => {
    const el = editorRef.current
    if (!el) return
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0) return
    const range = sel.getRangeAt(0)
    if (!el.contains(range.commonAncestorContainer)) return
    savedRangeRef.current = range.cloneRange()
  }, [])

  React.useEffect(() => {
    const el = editorRef.current
    if (!el) return

    const resetBumped = lastResetKeyRef.current !== resetKey
    if (resetBumped) {
      lastResetKeyRef.current = resetKey
      el.innerHTML = value
      savedRangeRef.current = null
      return
    }

    if (document.activeElement === el) return

    if (el.innerHTML !== value) {
      el.innerHTML = value
    }
  }, [value, resetKey])

  const restoreSelection = React.useCallback(() => {
    const el = editorRef.current
    if (!el) return
    el.focus()
    const sel = window.getSelection()
    if (!sel) return
    const saved = savedRangeRef.current
    if (saved) {
      try {
        if (el.contains(saved.commonAncestorContainer)) {
          sel.removeAllRanges()
          sel.addRange(saved)
          return
        }
      } catch {
        savedRangeRef.current = null
      }
    }
    placeCaretAtEnd(el)
    if (sel.rangeCount > 0) savedRangeRef.current = sel.getRangeAt(0).cloneRange()
  }, [])

  const run = (command: string, commandValue?: string) => {
    if (disabled) return
    const el = editorRef.current
    if (!el) return

    const listCmd = command === 'insertUnorderedList' || command === 'insertOrderedList'
    if (listCmd && isEditorVisuallyEmpty(el.innerHTML)) {
      el.innerHTML = ''
      placeCaretAtEnd(el)
      const sel = window.getSelection()
      if (sel?.rangeCount) savedRangeRef.current = sel.getRangeAt(0).cloneRange()
    } else {
      restoreSelection()
    }

    if (listCmd) {
      let sel = window.getSelection()
      if (!sel || sel.rangeCount === 0) {
        placeCaretAtEnd(el)
        sel = window.getSelection()
        if (!sel || sel.rangeCount === 0) return
      }
      let range = sel.getRangeAt(0)
      if (!el.contains(range.commonAncestorContainer)) {
        placeCaretAtEnd(el)
        sel = window.getSelection()
        if (!sel || sel.rangeCount === 0) return
        range = sel.getRangeAt(0)
      }
      try {
        insertListAtRange(el, command === 'insertOrderedList', range)
      } catch {
        try {
          document.execCommand(command, false, commandValue)
        } catch {
          // ignore
        }
      }
    } else {
      try {
        document.execCommand(command, false, commandValue)
      } catch {
        // ignore
      }
    }

    captureSelection()
    onChange(el.innerHTML)
  }

  const onInput = () => {
    const el = editorRef.current
    if (!el) return
    captureSelection()
    onChange(el.innerHTML)
  }

  const removeList = () => {
    if (disabled) return
    const el = editorRef.current
    if (!el) return
    restoreSelection()
    const changed = unwrapCurrentListItem(el)
    if (changed) {
      captureSelection()
      onChange(el.innerHTML)
    }
  }

  const onEditorKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    if (e.key === 'Tab' && e.shiftKey) {
      const el = editorRef.current
      if (!el) return
      const sel = window.getSelection()
      if (!sel?.rangeCount) return
      const li = findAncestorLi(sel.getRangeAt(0).commonAncestorContainer, el)
      if (!li) return
      e.preventDefault()
      restoreSelection()
      if (unwrapCurrentListItem(el)) {
        captureSelection()
        onChange(el.innerHTML)
      }
    }
  }

  return (
    <div className={cn('flex min-w-0 flex-col', disabled && 'pointer-events-none')}>
      <span id={labelId} className="text-caption font-semibold uppercase text-text-muted mb-s">
        {label}
      </span>

      <div
        className={cn(
          'rounded-sm border border-border-main bg-bg-section',
          !noShadow && 'shadow-card',
          disabled && formControlDisabledSurfaceClassName,
        )}
      >
        <div
          className="flex flex-wrap gap-xs rounded-t-sm border-b border-border-main bg-disabled/30 p-s"
          role="toolbar"
          aria-label="Форматирование текста"
        >
          <ToolbarButton label="Жирный" disabled={disabled} onClick={() => run('bold')}>
            <Bold className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Курсив" disabled={disabled} onClick={() => run('italic')}>
            <Italic className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Подчёркнутый" disabled={disabled} onClick={() => run('underline')}>
            <Underline className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Зачёркнутый" disabled={disabled} onClick={() => run('strikeThrough')}>
            <Strikethrough className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Маркированный список" disabled={disabled} onClick={() => run('insertUnorderedList')}>
            <List className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Нумерованный список" disabled={disabled} onClick={() => run('insertOrderedList')}>
            <ListOrdered className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton
            label="Убрать список у текущего пункта"
            title="Убрать маркеры у этой строки (или Shift+Tab внутри списка)"
            disabled={disabled}
            onClick={removeList}
          >
            <ListMinus className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Отменить" disabled={disabled} onClick={() => run('undo')}>
            <Undo2 className={toolbarIconClassName} />
          </ToolbarButton>
          <ToolbarButton label="Повторить" disabled={disabled} onClick={() => run('redo')}>
            <Redo2 className={toolbarIconClassName} />
          </ToolbarButton>
        </div>

        <div
          ref={editorRef}
          role="textbox"
          aria-labelledby={labelId}
          aria-multiline="true"
          contentEditable={!disabled}
          suppressContentEditableWarning
          onMouseUp={captureSelection}
          onKeyDown={onEditorKeyDown}
          onKeyUp={captureSelection}
          onSelect={captureSelection}
          onInput={onInput}
          className={cn(
            'min-h-[180px] max-h-[320px] overflow-y-auto rounded-b-sm px-m py-m text-body text-text-main outline-none min-[400px]:py-s',
            'focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-inset',
            '[&_ul]:my-m [&_ul]:list-outside [&_ul]:list-disc [&_ul]:ps-6',
            '[&_ol]:my-m [&_ol]:list-outside [&_ol]:list-decimal [&_ol]:ps-6',
            '[&_li]:my-xs',
            '[&_li>p:first-child]:m-0 [&_li>p:first-child]:inline',
            '[&_li>p:not(:first-child)]:mt-m [&_li>p:not(:first-child)]:block',
            '[&_li>div:first-child]:m-0 [&_li>div:first-child]:inline',
            '[&_li>div:not(:first-child)]:mt-m [&_li>div:not(:first-child)]:block',
          )}
        />
      </div>
    </div>
  )
}
