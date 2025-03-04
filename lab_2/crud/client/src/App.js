import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
    const [albums, setAlbums] = useState([]);
    const [photos, setPhotos] = useState([]);
    const [albumName, setAlbName] = useState("");
    const [selectedAlbum, setSelectedAlbum] = useState(null);
    const [photoFile, setPhotoFile] = useState(null);
    const [fullSizePhoto, setFullSizePhoto] = useState(null);
    const [photoDescription, setPhotoDescription] = useState("");

    useEffect(() => {
        getAlbums();
    }, []);

    const getAlbums = async () => {
        try {
            const response = await axios.get("http://localhost:5000/albums");
            setAlbums(response.data);
        } catch (error) {
            console.error("error:", error);
            alert("Failed to fetch albums.");
        }
    };

    const createAlbum = async () => {
        if (!albumName) {
            alert("Enter an album name.");
            return;
        }

        try {
            await axios.post("http://localhost:5000/albums", { name: albumName });
            setAlbName("");
            getAlbums();
        } catch (error) {
            console.error("Error creating album:", error);
            alert("error create album.");
        }
    };

    const getPhotos = async (albumId) => {
        try {
            const response = await axios.get(`http://localhost:5000/photos/${albumId}`);
            setPhotos(response.data);
            setSelectedAlbum(albumId);
        } catch (error) {
            console.error("error:", error);
            alert("error load photos.");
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
            console.log("Uploading photo...");
            await axios.post("http://localhost:5000/photos", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            setPhotoFile(null);
            setPhotoDescription("");
            getPhotos(selectedAlbum);
            //getPhotos(photoDescription);

        } catch (error) {
            console.error("Error uploading photo:", error.response ? error.response.data : error);
            alert("error upload photo.");
        }
    };

    return (
        <div className="container">
            <div className="sidebar">
                <h2>Albums</h2>
                <input
                    type="text"
                    placeholder="New Album"
                    value={albumName}
                    onChange={(e) => setAlbName(e.target.value)}
                />
                <button className="create-btn" onClick={createAlbum}>Create Album</button>

                <div className="album-list">
                    {albums.map((album) => (
                        <div key={album.id} className="album-item" onClick={() => getPhotos(album.id)}>
                            {album.name}
                        </div>
                    ))}
                </div>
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
                            <div key={photo.id} className="gallery" onClick={() => setFullSizePhoto(photo.url)}>
                                <img src={`http://localhost:5000${photo.url}`} alt="Uploaded" />
                                <div className="desc">{photo.description || "No description"}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}
            </div>
            {fullSizePhoto && (
                <div className="full-size-overlay show" onClick={() => setFullSizePhoto(null)}>
                    <img src={`http://localhost:5000${fullSizePhoto}`} alt="Full Size" />
                </div>
            )}
        </div>
    );
};

export default App;
