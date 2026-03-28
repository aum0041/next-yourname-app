export default function AboutMe() {
  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <h1 className="text-4xl font-bold tracking-tight">
        About <span className="text-[#FF5C00]">Me</span>
      </h1>

      <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
        I find fulfillment in blending visual design with the power of coding to create meaningful experiences.
      </h2>

      <div className="flex flex-col gap-6 text-gray-400 leading-relaxed text-lg">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto
          earum voluptates obcaecati corrupti voluptatem.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto
          earum voluptates obcaecati corrupti voluptatem. Lorem ipsum dolor sit
          amet consectetur adipisicing elit. Iusto maxime tempora at neque a
          adipisci nulla voluptatem?
        </p>
      </div>
    </div>
  );
}