"use client";

export default function HowItWorksVideo() {
  return (
    <section className="w-full py-20 px-4 flex justify-center items-center">
      <div
        className="bg-white rounded-3xl mx-auto w-full max-w-5xl flex flex-col items-center justify-center shadow-xl"
        style={{
          boxShadow:
            "0 8px 40px 12px rgba(34,197,94,0.3), 0 0 30px 10px rgba(34,197,94,0.15)",
        }}
      >
        <div className="md:mt-8 md:mb-10 mt-4 mb-6 text-green-900  text-center text-3xl md:text-4xl font-bold tracking-tight">
          See{" "}
          <span className="text-yellow-500 underline decoration-yellow-300 underline-offset-4">
            BlogMatee
          </span>{" "}
          in Action
        </div>
        <div className="w-full max-w-5xl aspect-video px-4 pb-10 flex justify-center items-center">
          <div
            style={{
              position: "relative",
              width: "100%",
              paddingBottom: "56.25%",
            }}
          >
            <iframe
              src="https://player.vimeo.com/video/1114235838?title=0&byline=0&portrait=0"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: "1.5rem",
                boxShadow: "0 6px 18px rgba(34,197,94,0.25)",
              }}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Vimeo Video Embed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
