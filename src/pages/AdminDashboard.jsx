import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Upload, CheckCircle, Trash2, LogOut, Image as ImageIcon } from 'lucide-react';

const AdminDashboard = () => {
    const [imageUrl, setImageUrl] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [prompt, setPrompt] = useState('');
    const [success, setSuccess] = useState(false);
    const [uploadMethod, setUploadMethod] = useState('file'); // 'file' or 'url'
    const { isAdminLoggedIn, addImage, logout, images, deleteImage } = useApp();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAdminLoggedIn) {
            navigate('/admin');
        }
    }, [isAdminLoggedIn, navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            setImageFile(file);

            // Create preview and convert to base64
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!prompt) {
            return;
        }

        let finalImageUrl = '';

        if (uploadMethod === 'file' && imagePreview) {
            finalImageUrl = imagePreview; // Use base64 data URL
        } else if (uploadMethod === 'url' && imageUrl) {
            finalImageUrl = imageUrl;
        } else {
            return; // No image provided
        }

        addImage({ url: finalImageUrl, prompt });

        // Reset form
        setImageUrl('');
        setImageFile(null);
        setImagePreview('');
        setPrompt('');
        setSuccess(true);

        // Reset file input
        const fileInput = document.getElementById('imageFile');
        if (fileInput) fileInput.value = '';

        setTimeout(() => setSuccess(false), 3000);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this image?')) {
            deleteImage(id);
        }
    };

    return (
        <div className="container fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Admin Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Upload and manage AI-generated images</p>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary">
                    <LogOut size={18} />
                    Logout
                </button>
            </div>

            <div className="form-container">
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Upload New Image</h3>

                    {success && (
                        <div className="alert alert-success">
                            <CheckCircle size={20} />
                            Image uploaded successfully!
                        </div>
                    )}

                    {/* Upload Method Toggle */}
                    <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
                        <button
                            type="button"
                            className={uploadMethod === 'file' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setUploadMethod('file')}
                            style={{ flex: 1 }}
                        >
                            <ImageIcon size={18} />
                            Upload File
                        </button>
                        <button
                            type="button"
                            className={uploadMethod === 'url' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setUploadMethod('url')}
                            style={{ flex: 1 }}
                        >
                            <Upload size={18} />
                            Image URL
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {uploadMethod === 'file' ? (
                            <div className="input-group">
                                <label className="input-label" htmlFor="imageFile">
                                    Select Image File
                                </label>
                                <input
                                    id="imageFile"
                                    type="file"
                                    className="input"
                                    onChange={handleFileChange}
                                    accept="image/*"
                                    required
                                />
                                {imagePreview && (
                                    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            style={{
                                                maxWidth: '100%',
                                                maxHeight: '200px',
                                                borderRadius: 'var(--radius-md)',
                                                border: '1px solid var(--border-color)'
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="input-group">
                                <label className="input-label" htmlFor="imageUrl">
                                    Image URL
                                </label>
                                <input
                                    id="imageUrl"
                                    type="url"
                                    className="input"
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    placeholder="https://example.com/image.jpg"
                                    required
                                />
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                    Enter the URL of your AI-generated image
                                </p>
                            </div>
                        )}

                        <div className="input-group">
                            <label className="input-label" htmlFor="prompt">
                                Prompt
                            </label>
                            <textarea
                                id="prompt"
                                className="input textarea"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe the prompt used to generate this image..."
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            <Upload size={18} />
                            Post Image
                        </button>
                    </form>
                </div>
            </div>

            {images.length > 0 && (
                <div style={{ marginTop: '3rem' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Uploaded Images ({images.length})</h2>
                    <div className="grid">
                        {images.map((image) => (
                            <div key={image.id} className="image-card">
                                <img src={image.url} alt={image.prompt} />
                                <div className="image-card-overlay" style={{ transform: 'translateY(0)' }}>
                                    <p className="image-card-prompt">{image.prompt}</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                        {new Date(image.date).toLocaleDateString()}
                                    </p>
                                    <button
                                        onClick={() => handleDelete(image.id)}
                                        className="btn btn-danger"
                                        style={{ marginTop: '1rem', width: '100%' }}
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
