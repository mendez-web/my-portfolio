export const About = () => {
  return (
    <section className=" flex flex-col w-full min-h-[55vh] bg-white text-black items-center p-6">
      <div className="body text-[1rem] text-dark-surface/90 bg-accent/20 p-4 rounded-lg">
        <h1 className="header text-[2.2rem] font-bold text-center pb-4 text-black">
          About Me!
        </h1>
        <p className="text-[1.5rem] text-start leading-relaxed">
          Im Eugene Mendez, a passionate web developer focusing on creating
          responsive and user-friendly websites.
        </p>
        <p className="text-[1.1rem] mt-3">
          I graduated in ICCT Colleges in the Philippines with a degree of
          Information Systems. All of my current knowledge are self learned, and
          with hardwork, I reached my current level.
        </p>
      </div>
    </section>
  );
};

