"use client"

import { useState } from "react"
import { Upload, File, X } from "lucide-react"

const FileUploader = ({ onFileSelect, acceptedTypes = ".pdf,.doc,.docx", maxSize = 5 }) => {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file) => {
    if (file.size > maxSize * 1024 * 1024) {
      alert(`File size should be less than ${maxSize}MB`)
      return
    }
    setSelectedFile(file)
    onFileSelect(file)
  }

  const removeFile = () => {
    setSelectedFile(null)
    onFileSelect(null)
  }

  return (
    <div className="w-full">
      <div
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors duration-200
          ${dragActive
            ? "border-blue-600 bg-blue-50"
            : "border-blue-100 hover:border-blue-400 bg-white/80 backdrop-blur-md"}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleChange}
          accept={acceptedTypes}
        />
        {selectedFile ? (
          <div className="flex items-center justify-center space-x-2">
            <File className="h-8 w-8 text-blue-600" />
            <div className="flex-1 text-left">
              <p className="text-sm font-bold text-gray-900">{selectedFile.name}</p>
              <p className="text-xs text-gray-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button onClick={removeFile} className="p-1 hover:bg-blue-50 rounded-xl">
              <X className="h-4 w-4 text-blue-600" />
            </button>
          </div>
        ) : (
          <div>
            <Upload className="mx-auto h-12 w-12 text-blue-400" />
            <p className="mt-2 text-sm text-blue-700">
              <span className="font-bold text-blue-600 hover:text-amber-500">
                Click to upload
              </span>{" "}
              or drag and drop
            </p>
            <p className="text-xs text-gray-500">
              {acceptedTypes.replace(/\./g, "").toUpperCase()} up to {maxSize}MB
            </p>
            <p className="mt-2 text-xs text-gray-400">Powered by DevLens</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default FileUploader
