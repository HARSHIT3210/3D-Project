import { testimonials } from "../constants";
import GlowCard from "../components/GlowCard";

const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full bg-white rounded-2xl md:px-10 px-5">
        <div className="flex flex-col items-center gap-5">
            <div className="hero-badge">
              <p>⭐️ Customer feedback highlights</p>
            </div>
            <div>
              <h1 className="font-semibold md:text-5xl text-3xl text-center">
                What People Say About Me?
              </h1>
            </div>
          </div>
        <div className="lg:columns-3 md:columns-2 columns-1 mt-16 mb-10">
          {testimonials.map((testimonial, index) => (
            <GlowCard card={testimonial} key={index} index={index}>
              <div className="flex items-center gap-3">
                <div>
                  <img src={testimonial.imgPath} alt="" />
                </div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-white-50">{testimonial.mentions}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
