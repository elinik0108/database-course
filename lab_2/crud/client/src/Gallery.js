import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const Gallery = ({ token, setToken }) => {
    const [albums, setAlbums] = useState([]);
    const [photos, setPhotos] = useState([]);
    const [albumName, setAlbumName] = useState("");
    const [selectedAlbum, setSelectedAlbum] = useState(null);
    const [photoFile, setPhotoFile] = useState(null);
    const [photoDescription, setPhotoDescription] = useState("");
    const [fullSizePhoto, setFullSizePhoto] = useState(null);

    const fetchAlbums = async () => {
        try {
            const response = await axios.get("http://localhost:5000/albums", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAlbums(response.data);
        } catch (error) {
            console.error("Error fetching albums:", error);
            alert("Failed to fetch albums.");
        }
    };


    useEffect(() => {
        fetchAlbums();
    }, []);

    const createAlbum = async () => {
        if (!albumName) {
            alert("Please enter an album name.");
            return;
        }

        try {
            await axios.post(
                "http://localhost:5000/albums",
                { name: albumName },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setAlbumName("");
            fetchAlbums();
        } catch (error) {
            console.error("Error creating album:", error);
            alert("Failed to create album.");
        }
    };

    const fetchPhotos = async (albumId) => {
        try {
            const response = await axios.get(`http://localhost:5000/photos/${albumId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPhotos(response.data);
            setSelectedAlbum(albumId);
        } catch (error) {
            console.error("Error fetching photos:", error);
            alert("Error loading photos.");
        }
    };

    const uploadPhoto = async () => {
        if (!photoFile) {
            alert("Select a photo before uploading.");
            return;
        }
        if (!selectedAlbum) {
            alert("Select an album first.");
            return;
        }

        const formData = new FormData();
        formData.append("photo", photoFile);
        formData.append("album_id", selectedAlbum);
        formData.append("description", photoDescription);

        try {
            await axios.post("http://localhost:5000/photos", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`
                }
            });

            setPhotoFile(null);
            setPhotoDescription("");
            fetchPhotos(selectedAlbum);
        } catch (error) {
            console.error("Error uploading photo:", error.response ? error.response.data : error);
            alert("Error uploading photo.");
        }
    };

    const deletePhoto = async (photoId) => {
        if (!window.confirm("Are you sure you want to delete this photo?")) return;

        try {
            await axios.delete(`http://localhost:5000/photos/${photoId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Photo deleted successfully!");
            fetchPhotos(selectedAlbum);
        } catch (error) {
            console.error("Error deleting photo:", error);
            alert("Failed to delete photo.");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        window.location.reload();
    };

    const deleteAlbum = async (albumId) => {
        if (!window.confirm("Are you sure you want to delete this album?")) return;

        try {
            const response = await axios.delete(`http://localhost:5000/albums/${albumId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert("Album deleted successfully!");
            fetchAlbums();
        } catch (error) {
            console.error("Error deleting album:", error);
            alert("Failed to delete album.");
        }
    };

    const viewFullSizePhoto = (photoUrl) => {
        setFullSizePhoto(photoUrl);
    };

    return (
        <div className="container">
            <div className="sidebar">
                <h2>Albums</h2>
                <input
                    type="text"
                    placeholder="New Album Name"
                    value={albumName}
                    onChange={(e) => setAlbumName(e.target.value)}
                />
                <button className="create-btn" onClick={createAlbum}>Create Album</button>

                <div className="albums-container">
                    {albums.length === 0 ? (
                        <p>No albums found. Try creating one.</p>
                    ) : (
                        albums.map((album) => (
                            <div key={album.id} className="album-item">
                                <p onClick={() => fetchPhotos(album.id)}> {album.name}</p>
                                <p className="timestamp">{new Date(album.created_at).toLocaleString("sv-SE")}</p>
                                <button className="delete-btn" onClick={() => deleteAlbum(album.id)}>Delete</button>
                            </div>
                        ))
                    )}
                </div>
                <button className="logout-btn" onClick={logout}>Logout</button>
            </div>

            <div className="main-content">
                {selectedAlbum && (
                    <>
                        <h2>Upload Photo</h2>
                        <input type="file" onChange={(e) => setPhotoFile(e.target.files[0])} />
                        <input
                            type="text"
                            placeholder="Photo description"
                            value={photoDescription}
                            onChange={(e) => setPhotoDescription(e.target.value)}
                        />
                        <button className="upload-btn" onClick={uploadPhoto}>Upload</button>

                        <h2>Photos</h2>
                        <div className="photo-grid">
                            {photos.map((photo) => (
                                <div key={photo.id} className="gallery">
                                    <div className="photo-overlay">
                                        <button className="delete-btn" onClick={() => deletePhoto(photo.id)}>❌</button>
                                    </div>
                                    <img src={`http://localhost:5000${photo.url}`} alt="Uploaded" />
                                    <p className="timestamp">{new Date(photo.uploaded_at).toLocaleString("sv-SE")}</p>
                                    <div className="desc">
                                        {photo.description || "No description"}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Gallery;
