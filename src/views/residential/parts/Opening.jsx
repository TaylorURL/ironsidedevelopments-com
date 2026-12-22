import EstimateAsks from '../../../components/page-bands/EstimateAsks';
import Photo from '../../../components/photos/Photo';

/** The River Oaks driveway edge to edge, with the title over the shaded house beside it. */
export default function Opening() {
  return (
    <section className="on-dark relative isolate -mt-header overflow-hidden bg-night pt-header lg:flex lg:h-[min(58vw,calc(100svh-2.25rem))] lg:min-h-[38rem] lg:items-center">
      {/* On a wide screen the photo starts right of the edge, so the whole driveway clears the title. */}
      <Photo
        name="river-oaks-driveway"
        alt="A driveway of large concrete squares divided by lines of green turf, seen from above"
        sizes="(min-width: 1024px) 100vw, 120vw"
        phone="river-oaks-phone"
        priority
        className="-mt-header h-[118vw] w-full bg-transparent object-[54%_50%] [mask-image:linear-gradient(#000_72%,transparent)] sm:h-[84vw] lg:absolute lg:inset-y-0 lg:left-[15vw] lg:-z-10 lg:mt-0 lg:h-full lg:object-[0_46%] lg:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.2)_16%,rgba(0,0,0,0.24)_27%,#000_46%)]"
      />
      <div className="relative -mt-[17vw] px-gutter pb-12 sm:-mt-[10vw] lg:mt-0 lg:pb-0">
        <h1 className="text-[19.5vw] leading-[0.88] sm:text-[15vw] lg:text-[min(10.6vw,17svh)]">
          Concrete <br />
          for your <br className="sm:hidden lg:inline" />
          home
        </h1>
        <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-white lg:mt-[2vw]">
          Driveways, patios, foundations and repairs, with one of our senior people on the job from
          the first form to the last.
        </p>
        <EstimateAsks className="mt-[2vw] hidden lg:flex" />
      </div>
    </section>
  );
}
