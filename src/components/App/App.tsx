import Section from "../Section/Section";
import Container from "../Container/Container";
// import { useEffect } from "react";
import { getPhotos } from "../../services/photos";
import Form from "../Form/Form";
import { Toaster } from "react-hot-toast";

export default function App() {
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
        </Container>
        Home page
      </Section>
    </>
  );
}
