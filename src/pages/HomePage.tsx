import Hero from "../components/Hero";
import MainLayout from "../layout/MainLayoyt";

const HomePage = () => {
  return (
    <MainLayout>
      <Hero
        name="Brad"
        text="I build friendly web experiences and help others become confident, modern developers."
      />
    </MainLayout>
  );
};

export default HomePage;
