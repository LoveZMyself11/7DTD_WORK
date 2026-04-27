import { useState, useRef, useCallback } from 'react'
import { Upload, FileArchive } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function UploadZone({ accept, maxSize, label, sublabel, onUpload }) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef(null)

  const formatSize = (bytes) => {
    if (bytes >= 1024 * 1024 * 1024) return (bytes / (1024 * 1024 * 1024)).toFixed(0) + 'GB'
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(0) + 'MB'
    if (bytes >= 1024) return (bytes / 1024).toFixed(0) + 'KB'
    return bytes + 'B'
  }

  const handleFiles = useCallback((files) => {
    const fileList = Array.from(files)
    const valid = []
    const errors = []
    for (const file of fileList) {
      if (maxSize && file.size > maxSize) {
        errors.push(`${file.name} 超过大小限制 (${formatSize(maxSize)})`)
        continue
      }
      const ext = file.name.split('.').pop()?.toLowerCase()
      const acceptList = accept.split(',').map((a) => a.trim().replace('.', ''))
      if (acceptList.length && !acceptList.includes(ext)) {
        errors.push(`${file.name} 格式不支持`)
        continue
      }
      valid.push(file)
    }
    if (errors.length) {
      alert(errors.join('\n'))
    }
    if (valid.length) {
      onUpload(valid)
    }
  }, [accept, maxSize, onUpload])

  const onDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const onDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }, [handleFiles])

  const onInputChange = (e) => {
    handleFiles(e.target.files)
    e.target.value = ''
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={cn(
        'group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 transition-colors',
        isDragging
          ? 'border-primary bg-primary/5'
          : 'border-gray-300 bg-gray-50/50 hover:border-gray-400 hover:bg-gray-50'
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        className="hidden"
        onChange={onInputChange}
      />
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 group-hover:bg-gray-200 transition-colors">
        {isDragging ? (
          <FileArchive className="h-6 w-6 text-primary" />
        ) : (
          <Upload className="h-6 w-6 text-gray-400 group-hover:text-gray-500" />
        )}
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      <p className="mt-1 text-xs text-muted-foreground">{sublabel}</p>
    </div>
  )
}
