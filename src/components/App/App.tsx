import Section from "../Section/Section";
import Container from "../Container/Container";
// import { useEffect } from "react";
import { getPhotos } from "../../services/photos";
import Form from "../Form/Form";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import type { Photo } from "../../types/photo";
import PhotosGallery from "../PhotosGallery/PhotosGallery";


export default function App() {

  const [photos, setPhotos] = useState<Photo[]>([]);

  // useEffect(() => {
  //   const getData = async () => {
  //     const data = await getPhotos("cats");
  //     console.log(data);
  //   };
  //   getData();
  // }, []);

  const handleSubmit = async (query: string) => {
    try {
      const data = await getPhotos(query);
      if(data.length === 0){
        setPhotos([])
toast.error("Try another search query!")
        return
      }
      setPhotos(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Section>
        <Container>
          <Toaster position="top-right" reverseOrder={false} />
          <Form onSubmit={handleSubmit} />
          {photos.length > 0 && <PhotosGallery photos={photos}/> }
        </Container>
        
      </Section>
    </>
  );
}
