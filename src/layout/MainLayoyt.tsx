const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="max-w-6xl mx-auto px-6 bg-gray-900">
      <section className="max-w-6xl mx-auto px-6 my-8">{children}</section>
    </main>
  );
};

export default MainLayout;
