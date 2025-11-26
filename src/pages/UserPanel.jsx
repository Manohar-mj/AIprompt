import { useApp } from '../context/AppContext';
import { ImageIcon } from 'lucide-react';

const UserPanel = () => {
    const { images } = useApp();

    return (
        <div className="container fade-in">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1>AI Generated Gallery</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    Explore stunning AI-generated images and their prompts
                </p>
            </div>

            {images.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <ImageIcon size={80} />
                    </div>
                    <div className="empty-state-text">No images yet</div>
                    <p style={{ color: 'var(--text-muted)' }}>
                        Images uploaded by the admin will appear here
                    </p>
                </div>
            ) : (
                <div className="grid">
                    {images.map((image) => (
                        <div key={image.id} className="image-card">
                            <img src={image.url} alt={image.prompt} />
                            <div className="image-card-overlay">
                                <p className="image-card-prompt">{image.prompt}</p>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                    {new Date(image.date).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserPanel;
