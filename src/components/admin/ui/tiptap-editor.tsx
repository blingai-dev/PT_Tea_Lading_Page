'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useEditor, EditorContent, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { TextAlign } from '@tiptap/extension-text-align'
import { Image } from '@tiptap/extension-image'
import { Link } from '@tiptap/extension-link'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import { Highlight } from '@tiptap/extension-highlight'
import { FontFamily } from '@tiptap/extension-font-family'
import Placeholder from '@tiptap/extension-placeholder'
import { Extension } from '@tiptap/core'
import { TextSelection, AllSelection } from '@tiptap/pm/state'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  IndentIncrease,
  IndentDecrease,
  List,
  ListOrdered,
  ImageIcon,
  Link as LinkIcon,
  Palette,
  Highlighter,
  Undo2,
  Redo2,
} from 'lucide-react'

// ─── Type declarations ────────────────────────────────────────────────────────

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    fontSize: {
      setFontSize: (size: string) => ReturnType
      unsetFontSize: () => ReturnType
    }
    indent: {
      indent: () => ReturnType
      outdent: () => ReturnType
    }
  }
}

// ─── Custom FontSize Extension ────────────────────────────────────────────────

const FontSize = Extension.create({
  name: 'fontSize',
  addOptions() {
    return { types: ['textStyle'] }
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            parseHTML: (element) => element.style.fontSize?.replace(/['"]+/g, ''),
            renderHTML: (attributes) => {
              if (!attributes.fontSize) return {}
              return { style: `font-size: ${attributes.fontSize}` }
            },
          },
        },
      },
    ]
  },
  addCommands() {
    return {
      setFontSize:
        (fontSize: string) =>
        ({ chain }) =>
          chain().setMark('textStyle', { fontSize }).run(),
      unsetFontSize:
        () =>
        ({ chain }) =>
          chain().setMark('textStyle', { fontSize: null }).removeEmptyTextStyle().run(),
    }
  },
})

// ─── Custom Indent Extension ──────────────────────────────────────────────────

const Indent = Extension.create({
  name: 'indent',
  addOptions() {
    return { types: ['heading', 'paragraph'], minLevel: 0, maxLevel: 8 }
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          indent: {
            default: 0,
            parseHTML: (el) => {
              const attr = el.getAttribute('data-indent')
              return attr ? parseInt(attr, 10) : 0
            },
            renderHTML: (attrs) => {
              if (!attrs.indent) return {}
              return { 'data-indent': attrs.indent, style: `margin-left: ${attrs.indent * 2}rem` }
            },
          },
        },
      },
    ]
  },
  addCommands() {
    const applyDelta = (tr: any, pos: number, delta: number, min: number, max: number) => {
      const node = tr.doc?.nodeAt(pos)
      if (!node) return tr
      const next = (node.attrs.indent || 0) + delta
      if (next < min || next > max) return tr
      const { indent: _old, ...rest } = node.attrs
      return tr.setNodeMarkup(pos, node.type, { ...rest, indent: next })
    }
    const update = (tr: any, delta: number, opts: any) => {
      const { doc, selection } = tr
      if (!doc || !selection) return tr
      if (!(selection instanceof TextSelection || selection instanceof AllSelection)) return tr
      const { from, to } = selection
      doc.nodesBetween(from, to, (node: any, pos: number) => {
        if (opts.types.includes(node.type.name)) {
          tr = applyDelta(tr, pos, delta, opts.minLevel, opts.maxLevel)
          return false
        }
        return true
      })
      return tr
    }
    return {
      indent:
        () =>
        ({ tr, state, dispatch }: any) => {
          tr = update(tr.setSelection(state.selection), 1, this.options)
          if (tr.docChanged) { dispatch?.(tr); return true }
          return false
        },
      outdent:
        () =>
        ({ tr, state, dispatch }: any) => {
          tr = update(tr.setSelection(state.selection), -1, this.options)
          if (tr.docChanged) { dispatch?.(tr); return true }
          return false
        },
    }
  },
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.indent(),
      'Shift-Tab': () => this.editor.commands.outdent(),
    }
  },
})

// ─── Toolbar Button ───────────────────────────────────────────────────────────

const ToolbarBtn = React.forwardRef<
  HTMLButtonElement,
  {
    onClick?: () => void
    disabled?: boolean
    isActive?: boolean
    children: React.ReactNode
    title?: string
    className?: string
  } & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ onClick, disabled, isActive, children, title, className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    title={title}
    onClick={onClick}
    disabled={disabled}
    className={cn(
      'p-1.5 rounded transition-colors text-neutral-600',
      isActive ? 'bg-green-100 text-green-700' : 'hover:bg-neutral-100',
      disabled && 'opacity-30 cursor-not-allowed',
      className
    )}
    {...props}
  >
    {children}
  </button>
))
ToolbarBtn.displayName = 'ToolbarBtn'

// ─── Link Popover ─────────────────────────────────────────────────────────────

const LinkPopover = ({ editor, isActive }: { editor: any; isActive: boolean }) => {
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')

  useEffect(() => {
    if (open) {
      const attrs = editor.getAttributes('link')
      setUrl(attrs.href || '')
      const { from, to } = editor.state.selection
      if (from !== to) setText(editor.state.doc.textBetween(from, to, ' '))
      else setText('')
    }
  }, [open, editor])

  const handleSave = () => {
    if (!url) {
      if (editor.isActive('link')) editor.chain().focus().extendMarkRange('link').unsetLink().run()
      setOpen(false)
      return
    }
    const { from, to } = editor.state.selection
    const isSelectionEmpty = from === to
    const currentText = isSelectionEmpty ? '' : editor.state.doc.textBetween(from, to, ' ')

    if (text && text !== currentText) {
      editor.chain().focus().insertContent([
        { type: 'text', text, marks: [{ type: 'link', attrs: { href: url, target: '_blank' } }] },
        { type: 'text', text: ' ' },
      ]).run()
    } else if (isSelectionEmpty && !text) {
      editor.chain().focus().insertContent([
        { type: 'text', text: url, marks: [{ type: 'link', attrs: { href: url, target: '_blank' } }] },
        { type: 'text', text: ' ' },
      ]).run()
    } else {
      const chain = editor.chain().focus()
      if (editor.isActive('link')) chain.extendMarkRange('link')
      chain.setLink({ href: url, target: '_blank' }).run()
    }
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        title="Chèn liên kết"
        className={cn(
          'p-1.5 rounded transition-colors text-neutral-600',
          isActive ? 'bg-green-100 text-green-700' : 'hover:bg-neutral-100'
        )}
      >
        <LinkIcon size={15} />
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="w-80 p-4 space-y-3">
        <p className="text-sm font-medium text-[#3E4866]">Chèn liên kết</p>
        <div className="space-y-1">
          <label className="text-xs text-[#3E4866] font-medium">URL</label>
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            autoFocus
            className="h-8 text-sm border-[#D3D7E4] focus-visible:border-[#246BEF] focus-visible:ring-0"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs text-[#3E4866] font-medium">Văn bản hiển thị</label>
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tùy chọn"
            className="h-8 text-sm border-[#D3D7E4] focus-visible:border-[#246BEF] focus-visible:ring-0"
          />
        </div>
        <div className="flex justify-end gap-2 pt-1">
          {isActive && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-destructive border-destructive hover:bg-destructive hover:text-white"
              onClick={() => { editor.chain().focus().extendMarkRange('link').unsetLink().run(); setOpen(false) }}
            >
              Xóa link
            </Button>
          )}
          <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>Hủy</Button>
          <Button type="button" size="sm" onClick={handleSave}>Lưu</Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// ─── Toolbar ──────────────────────────────────────────────────────────────────

const Toolbar = ({ editor }: { editor: any }) => {
  const state = useEditorState({
    editor,
    selector: (ctx: any) => {
      try {
        const e = ctx.editor
        if (!e || !e.state || !e.schema) return null
        return {
          canUndo: e.can().undo(),
          canRedo: e.can().redo(),
          isBold: e.isActive('bold'),
          isItalic: e.isActive('italic'),
          isUnderline: e.isActive('underline'),
          isStrike: e.isActive('strike'),
          isBulletList: e.isActive('bulletList'),
          isOrderedList: e.isActive('orderedList'),
          isLink: e.isActive('link'),
          alignLeft: e.isActive({ textAlign: 'left' }),
          alignCenter: e.isActive({ textAlign: 'center' }),
          alignRight: e.isActive({ textAlign: 'right' }),
          alignJustify: e.isActive({ textAlign: 'justify' }),
          headingLevel: e.isActive('heading', { level: 1 }) ? '1'
            : e.isActive('heading', { level: 2 }) ? '2'
            : e.isActive('heading', { level: 3 }) ? '3'
            : e.isActive('heading', { level: 4 }) ? '4'
            : 'p',
          fontFamily: e.getAttributes('textStyle').fontFamily || '',
          fontSize: e.getAttributes('textStyle').fontSize || '',
          textColor: e.getAttributes('textStyle').color || '#000000',
          highlightColor: e.getAttributes('highlight').color || '#ffffff',
        }
      } catch {
        return null
      }
    },
  })

  if (!editor) return null

  const s = state ?? {
    canUndo: false, canRedo: false, isBold: false, isItalic: false,
    isUnderline: false, isStrike: false, isBulletList: false, isOrderedList: false,
    isLink: false, alignLeft: false, alignCenter: false, alignRight: false,
    alignJustify: false, headingLevel: 'p', fontFamily: '', fontSize: '',
    textColor: '#000000', highlightColor: '#ffffff',
  }

  const addImage = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e: any) => {
      const file = e.target.files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => editor.chain().focus().setImage({ src: reader.result as string }).run()
      reader.readAsDataURL(file)
    }
    input.click()
  }

  const sep = <div className="w-px self-stretch bg-neutral-200 mx-0.5" />

  const triggerClass = 'h-7 !w-auto shrink-0 text-xs px-2 py-0 gap-1 border-[#D3D7E4] bg-white focus:border-[#246BEF] data-[state=open]:border-[#246BEF] shadow-none rounded'

  return (
    <div className="flex flex-wrap items-center gap-0.5 p-1.5 border-b border-[#D3D7E4] bg-neutral-50">
      <ToolbarBtn onClick={() => editor.chain().focus().undo().run()} disabled={!s.canUndo} title="Hoàn tác">
        <Undo2 size={15} />
      </ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().redo().run()} disabled={!s.canRedo} title="Làm lại">
        <Redo2 size={15} />
      </ToolbarBtn>

      {sep}

      {/* Heading select */}
      <Select
        value={s.headingLevel}
        onValueChange={(val) => {
          if (!val || val === 'p') editor.chain().focus().setParagraph().run()
          else editor.chain().focus().setHeading({ level: parseInt(val) as 1 | 2 | 3 | 4 }).run()
        }}
      >
        <SelectTrigger className={cn(triggerClass, 'min-w-[100px]')}>
          <SelectValue>
            {s.headingLevel === 'p' ? 'Đoạn văn' : `Tiêu đề ${s.headingLevel}`}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="text-xs">
          <SelectItem value="p" className="text-xs">Đoạn văn</SelectItem>
          <SelectItem value="1" className="text-xl font-bold leading-tight">Tiêu đề 1</SelectItem>
          <SelectItem value="2" className="text-lg font-bold leading-tight">Tiêu đề 2</SelectItem>
          <SelectItem value="3" className="text-base font-semibold leading-tight">Tiêu đề 3</SelectItem>
          <SelectItem value="4" className="text-sm font-semibold leading-tight">Tiêu đề 4</SelectItem>
        </SelectContent>
      </Select>

      {/* Font family */}
      <Select
        value={s.fontFamily || '__default__'}
        onValueChange={(val) =>
          editor.chain().focus().setFontFamily(val === '__default__' ? '' : val).run()
        }
      >
        <SelectTrigger className={cn(triggerClass, 'min-w-[110px]')}>
          <SelectValue placeholder="Phông chữ">
            {s.fontFamily || 'Phông chữ'}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="text-xs">
          <SelectItem value="__default__" className="text-xs">Mặc định</SelectItem>
          {['Arial', 'Times New Roman', 'Courier New', 'Georgia'].map((f) => (
            <SelectItem key={f} value={f} className="text-xs" style={{ fontFamily: f }}>{f}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Font size */}
      <Select
        value={s.fontSize || '__default__'}
        onValueChange={(val) =>
          editor.chain().focus().setFontSize(val === '__default__' ? '' : val).run()
        }
      >
        <SelectTrigger className={cn(triggerClass, '!w-24')}>
          <SelectValue placeholder="Cỡ chữ">
            {s.fontSize ? s.fontSize.replace('px', '') : 'Cỡ chữ'}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="text-xs">
          <SelectItem value="__default__" className="text-xs">Mặc định</SelectItem>
          {['12px', '14px', '16px', '18px', '24px', '32px'].map((sz) => (
            <SelectItem key={sz} value={sz} className="text-xs">{sz.replace('px', '')}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {sep}

      <ToolbarBtn onClick={() => editor.chain().focus().toggleBold().run()} isActive={s.isBold} title="Đậm"><Bold size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleItalic().run()} isActive={s.isItalic} title="Nghiêng"><Italic size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={s.isUnderline} title="Gạch chân"><UnderlineIcon size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleStrike().run()} isActive={s.isStrike} title="Gạch ngang"><Strikethrough size={15} /></ToolbarBtn>

      {sep}

      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} isActive={s.alignLeft} title="Căn trái"><AlignLeft size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} isActive={s.alignCenter} title="Căn giữa"><AlignCenter size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} isActive={s.alignRight} title="Căn phải"><AlignRight size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().setTextAlign('justify').run()} isActive={s.alignJustify} title="Căn đều"><AlignJustify size={15} /></ToolbarBtn>

      {sep}

      <ToolbarBtn onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={s.isBulletList} title="Danh sách"><List size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={s.isOrderedList} title="Danh sách số"><ListOrdered size={15} /></ToolbarBtn>

      {sep}

      <ToolbarBtn onClick={() => editor.chain().focus().outdent().run()} title="Giảm thụt lề"><IndentDecrease size={15} /></ToolbarBtn>
      <ToolbarBtn onClick={() => editor.chain().focus().indent().run()} title="Tăng thụt lề"><IndentIncrease size={15} /></ToolbarBtn>

      {sep}

      <label className="p-1.5 rounded hover:bg-neutral-100 cursor-pointer text-neutral-600 relative flex items-center" title="Màu chữ">
        <Palette size={15} />
        <input type="color" className="absolute opacity-0 w-0 h-0" onInput={(e: any) => editor.chain().focus().setColor(e.target.value).run()} value={s.textColor} />
      </label>

      <label className="p-1.5 rounded hover:bg-neutral-100 cursor-pointer text-neutral-600 relative flex items-center" title="Màu nền chữ">
        <Highlighter size={15} />
        <input type="color" className="absolute opacity-0 w-0 h-0" onInput={(e: any) => editor.chain().focus().setHighlight({ color: e.target.value }).run()} value={s.highlightColor} />
      </label>

      {sep}

      <ToolbarBtn onClick={addImage} title="Chèn ảnh"><ImageIcon size={15} /></ToolbarBtn>
      <LinkPopover editor={editor} isActive={s.isLink} />
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface TiptapEditorProps {
  value?: string
  onChange?: (val: string) => void
  placeholder?: string
  label?: string
  required?: boolean
  error?: string
}

export default function TiptapEditor({
  value = '',
  onChange,
  placeholder = 'Bắt đầu viết nội dung bài viết...',
  label,
  required,
  error,
}: TiptapEditorProps) {
  const lastSyncedValue = useRef(value)
  const isInternalUpdate = useRef(false)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Image,
      Link.configure({ openOnClick: false }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      FontFamily,
      FontSize,
      Indent,
      Placeholder.configure({ placeholder }),
    ],
    content: lastSyncedValue.current,
    editorProps: {
      attributes: { class: 'tiptap-editor focus:outline-none min-h-[320px] p-3 prose prose-sm max-w-none' },
    },
    onUpdate: ({ editor: ed }) => {
      isInternalUpdate.current = true
      const html = ed.getHTML()
      const hasMedia = html.includes('<img') || html.includes('<video')
      const isEmpty = ed.isEmpty || (ed.getText().trim() === '' && !hasMedia)
      const final = isEmpty ? '' : html
      lastSyncedValue.current = final
      onChange?.(final)
      setTimeout(() => { isInternalUpdate.current = false }, 0)
    },
  })

  useEffect(() => {
    if (!editor || editor.isDestroyed) return
    if (value !== lastSyncedValue.current && !isInternalUpdate.current) {
      lastSyncedValue.current = value
      editor.commands.setContent(value || '')
    }
  }, [value, editor])

  return (
    <div className="w-full">
      {label && (
        <label className="text-[13px] font-medium text-[#3E4866] mb-1.5 block">
          {label}
          {required && <span className="text-[#DC2626] ml-1">*</span>}
        </label>
      )}

      <div className={cn(
        'border rounded-lg overflow-hidden bg-white transition-colors',
        error
          ? 'border-destructive'
          : 'border-[#D3D7E4] focus-within:border-[#246BEF]'
      )}>
        <Toolbar editor={editor} />
        <div className="max-h-[500px] overflow-y-auto">
          <EditorContent editor={editor} />
        </div>
      </div>

      {error && <p className="text-destructive text-xs mt-1">{error}</p>}
    </div>
  )
}
