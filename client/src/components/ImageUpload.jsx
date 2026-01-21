import { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';

const ImageUpload = ({ onImageUploaded, currentImageUrl }) => {
    const [dragActive, setDragActive] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(currentImageUrl || '');

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            await uploadFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = async (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            await uploadFile(e.target.files[0]);
        }
    };

    const uploadFile = async (file) => {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file');
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be less than 5MB');
            return;
        }

        setUploading(true);

        try {
            const formData = new FormData();
            formData.append('image', file);

            const response = await axios.post('http://localhost:5000/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            const imageUrl = response.data.imageUrl;
            setPreview(imageUrl);
            onImageUploaded(imageUrl);
            setUploading(false);
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Failed to upload image');
            setUploading(false);
        }
    };

    const clearImage = () => {
        setPreview('');
        onImageUploaded('');
    };

    return (
        <div className="space-y-3">
            {!preview ? (
                <div
                    className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${dragActive
                            ? 'border-primary bg-red-50'
                            : 'border-gray-300 hover:border-primary hover:bg-gray-50'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        id="image-upload"
                        className="hidden"
                        accept="image/*"
                        onChange={handleChange}
                        disabled={uploading}
                    />

                    {uploading ? (
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-600">Uploading...</p>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-3">
                            <div className="bg-gray-100 p-4 rounded-full">
                                <Upload className="w-8 h-8 text-gray-400" />
                            </div>
                            <div>
                                <p className="text-gray-700 font-medium mb-1">
                                    Drag and drop your image here
                                </p>
                                <p className="text-sm text-gray-500 mb-3">or</p>
                                <label
                                    htmlFor="image-upload"
                                    className="cursor-pointer bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors inline-block"
                                >
                                    Browse Files
                                </label>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                                PNG, JPG, GIF up to 5MB
                            </p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="relative border-2 border-gray-200 rounded-lg overflow-hidden">
                    <img
                        src={preview}
                        alt="Preview"
                        className="w-full h-48 object-cover"
                    />
                    <button
                        type="button"
                        onClick={clearImage}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                    >
                        <X className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                        <p className="text-white text-sm flex items-center gap-2">
                            <ImageIcon className="w-4 h-4" />
                            Image uploaded successfully
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
