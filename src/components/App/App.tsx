import Section from "../Section/Section";
import Container from "../Container/Container";
import { useEffect } from "react";
import { getPhotos } from "../../services/photos";

export default function App() {
  useEffect(() => {
    const getData = async () => {
      const data = await getPhotos("cats");
      console.log(data);
    };
    getData();
  }, []);

  return (
    <>
      <Section>
        <Container>Компоненти застосунку</Container>
        Home page
      </Section>
    </>
  );
}
