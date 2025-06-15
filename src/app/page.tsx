import { Container } from "@/shared/design-system/container";

const mockContentLayout = (
  <div className="mt-4 flex flex-col gap-y-1">
    {Array.from({ length: 15 }).map((_, i) => {
      const num = i + 1;

      return (
        <div
          key={i}
          className="flex h-12 items-center justify-center bg-gray-300 text-gray-600"
        >
          Dummy content ({num} / 15)
        </div>
      );
    })}
  </div>
);

export default function Home() {
  return (
    <Container className="py-10">
      <h1>ABOUT US</h1>
      {mockContentLayout}
      <h1 className="mt-10" id="service-menu">
        SERVICE MENU
      </h1>
      {mockContentLayout}
      <h1 className="mt-10">CLIENT</h1>
      {mockContentLayout}
      <h1 id="news" className="mt-10">
        NEWS
      </h1>
      {mockContentLayout}
    </Container>
  );
}
