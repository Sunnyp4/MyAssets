'use client'

import React, { useState } from 'react'

interface PopupModalProps {
    show: boolean
    title: string
    body: string
    options: string[]
    categories: any // Dynamic dropdown options
    onClose: () => void,
    onSave:()=> void
    onSelectChange?: (value: string) => void // Optional callback
    onCategoryChange?: (value: string) => void
}

const PopupModal: React.FC<PopupModalProps> = ({
    show,
    title,
    body,
    options,
    onClose,
    onSave,
    onSelectChange,
    onCategoryChange,
    categories
}) => {
    const [selectedOption, setSelectedOption] = useState<string>('')
    const [selectedCategory, setSelectedCategory] = useState<string>('')

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value
        setSelectedOption(value)
        if (onSelectChange) onSelectChange(value)
    }
    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value
        setSelectedCategory(value)
        if (onCategoryChange) onCategoryChange(value)
    }

    if (!show) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
                {/* Header */}
                <div className="flex justify-between items-center border-b pb-2">
                    <h2 className="text-xl font-semibold">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-500 text-xl font-bold"
                        aria-label="Close"
                    >
                        &times;
                    </button>
                </div>

                {/* Body */}
                <div className="py-4 space-y-4">
                    <p className="text-gray-700">{body}</p>

                    {/* Dynamic Dropdown */}
                    <div>
                        <label htmlFor="dropdown" className="block text-sm font-medium text-gray-700 mb-1">
                            Choose status
                        </label>
                        <select
                            id="dropdown"
                            value={selectedOption}
                            onChange={handleSelectChange}
                            className="block w-full px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">-- Select --</option>
                            {options.map((option, index) => (
                                <option key={index} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                    {selectedOption==='Non Usable' && <div>
                        <label htmlFor="dropdown" className="block text-sm font-medium text-gray-700 mb-1">
                            Choose asset
                        </label>
                        <select
                            id="dropdown"
                            value={selectedCategory}
                            onChange={handleCategoryChange}
                            className="block w-full px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="">-- Select --</option>
                            {categories.map((option: any, index: number) => (
                                <option key={index} value={option.id}>
                                    {option.name}
                                </option>
                            ))}

                        </select>
                    </div>}
                </div>

                {/* Footer */}
                <div className="flex justify-end pt-2 border-t">
  <button
    onClick={onClose}
    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
  >
    Close
  </button>
  <button
    onClick={onSave}
    className="ml-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
  >
    Save
  </button>
</div>

            </div>
        </div>
    )
}

export default PopupModal
