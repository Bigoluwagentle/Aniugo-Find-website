import "./Style.css";
import { useState, useEffect } from "react";
import { db, storage } from "./firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function Index() {
  const [formData, setFormData] = useState({
    name: "",
    tel: "",
    file: null,
    description: "",
  });

  const [uploads, setUploads] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "uploads"));
      const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUploads(items);
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setFormData({ ...formData, file: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.id]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.tel || !formData.file || !formData.description) {
      alert("All fields are required!");
      return;
    }

    const storageRef = ref(storage, `files/${formData.file.name}`);
    await uploadBytes(storageRef, formData.file);
    const fileURL = await getDownloadURL(storageRef);

    const docRef = await addDoc(collection(db, "uploads"), {
      name: formData.name,
      tel: formData.tel,
      fileName: formData.file.name,
      fileURL,
      description: formData.description,
    });

    setUploads([...uploads, { id: docRef.id, ...formData, fileURL }]);
    setFormData({ name: "", tel: "", file: null, description: "" });
  };

  return (
    <div id="header">
      <header>
        <h1>Aniugo Find</h1>
      </header>

      <div id="container">
        <h2>Share Your File</h2>
        <form onSubmit={handleSubmit}>
          <nav>
            <label htmlFor="name">NAME</label>
            <input type="text" id="name" placeholder="Enter Your Name"
              value={formData.name} onChange={handleChange} required />
          </nav>
          <nav>
            <label htmlFor="tel">Whatsapp Number</label>
            <input type="tel" id="tel" placeholder="Enter Your Whatsapp Number"
              value={formData.tel} onChange={handleChange} required />
          </nav>
          <nav>
            <label htmlFor="file">File</label>
            <input type="file" id="file" onChange={handleChange} required />
          </nav>
          <nav>
            <label htmlFor="description">Description</label>
            <textarea id="description"
              placeholder="Short Description about your uploaded file"
              value={formData.description} onChange={handleChange} required />
          </nav>
          <nav>
            <button type="submit">Share</button>
          </nav>
        </form>
      </div>

      <div id="wrapper">
        {uploads.map((item) => (
          <section key={item.id}>
            <h1>NAME: {item.name}</h1>
            <li>NUMBER: {item.tel}</li>
            <h4>File: {item.fileName}</h4>
            <p>DESCRIPTION: {item.description}</p>
            <a href={item.fileURL} target="_blank" rel="noopener noreferrer">
              <button>Open File</button>
            </a>
          </section>
        ))}
      </div>
    </div>
  );
}

export default Index;