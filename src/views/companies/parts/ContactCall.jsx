import OpenBox from '../../../components/layout/OpenBox';
import Photo from '../../../components/photos/Photo';
import { company, phoneHref } from '../../../constants/companies/CompanyConstants';

/** The phone number in the logo's box, set in the evening sky over a wet slab.
 * On a wide screen it holds still while the form beside it scrolls. */
export default function ContactCall() {
  return (
    <div className="relative isolate overflow-hidden lg:sticky lg:top-0 lg:h-svh lg:min-h-[40rem] lg:self-start bg-[linear-gradient(var(--night-sky)_35%,var(--night))] px-gutter pb-[62vw] pt-[calc(var(--header-height)+1rem)] text-center sm:pb-[52vw] lg:px-[3.5vw] lg:pb-0 lg:pt-[calc(var(--header-height)+2.4vw)]">
      <Photo
        name="dusk-slab"
        alt="A pump truck's boom reaching over a wide wet slab at sunset"
        sizes="(min-width: 1024px) 60vw, 100vw"
        phone="dusk-slab-phone"
        priority
        className="absolute inset-x-0 bottom-0 -z-10 h-[68vw] w-full bg-transparent object-[50%_70%] [mask-image:linear-gradient(transparent,#000_30%)] sm:h-[56vw] lg:h-[calc(100%-22vw)] lg:object-[60%_78%] lg:[@media(min-aspect-ratio:17/10)]:object-[60%_55%]"
      />
      <a href={phoneHref} className="group block text-white">
        <OpenBox
          as="span"
          drawn
          label="Call"
          labelClass="block font-display text-[4rem] font-semibold leading-[0.95] sm:text-[6rem] lg:text-[5.4vw]"
          bodyClass="px-1 pb-5 font-display text-[16.4vw] font-semibold leading-[0.9] underline-offset-[0.12em] group-hover:underline group-hover:decoration-brass group-hover:decoration-[3px] sm:pb-8 lg:px-0 lg:pb-[1.6vw] lg:text-[7.3vw] lg:leading-[0.9]"
        >
          {company.phone}
        </OpenBox>
      </a>
      <p className="mt-4 text-lg text-white lg:mt-[1.4vw] lg:text-xl">
        The fastest way is to call.
      </p>
    </div>
  );
}
