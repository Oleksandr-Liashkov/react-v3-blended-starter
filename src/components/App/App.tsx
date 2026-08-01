import Section from "../Section/Section";
import Container from "../Container/Container";
// import { useEffect } from "react";
import { getPhotos } from "../../services/photos";
import Form from "../Form/Form";
import toast, { Toaster } from "react-hot-toast";
import { useState } from "react";
import type { Photo } from "../../types/photo";
import PhotosGallery from "../PhotosGallery/PhotosGallery";
import Loader from "../Loader/Loader";
import Text from "../Text/Text";

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  // const [selectedPhoto, setSelectedPhoto] = useState<Photo|null>(null)

  // useEffect(() => {
  //   const getData = async () => {
  //     const data = await getPhotos("cats");
  //     console.log(data);
  //   };
  //   getData();
  // }, []);

  const handleSubmit = async (query: string) => {
    try {
      setIsLoading(true);
      setIsError(false);
      const data = await getPhotos(query);
      if (data.length === 0) {
        setPhotos([]);
        toast.error("Try another search query!");
        return;
      }
      setPhotos(data);
      console.log(data);
    } catch (error) {
      console.log(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Section>
        <Container>
          <Toaster position="top-right" reverseOrder={false} />
          <Form onSubmit={handleSubmit} />
          {photos.length > 0 && <PhotosGallery photos={photos} />}
          {isLoading && <Loader />}
          {isError && <Text>Something went whrong</Text>}
        </Container>
      </Section>
    </>
  );
}
