import Photo from '../photos/Photo';

/** The top of every page but home: words on slab gray, and the photo beside them when there is one. */
export default function PageHeader({ title, intro, photo, children }) {
  return (
    <section className="bg-slab">
      <div className={photo ? 'lg:grid lg:grid-cols-2' : ''}>
        <div
          className={`px-5 py-14 sm:px-8 lg:py-20 ${
            photo
              ? 'flex flex-col justify-center lg:pl-[max(2rem,calc((100vw-82rem)/2+2rem))] lg:pr-16'
              : 'mx-auto max-w-[82rem]'
          }`}
        >
          <h1 className="h-page max-w-[16ch]">{title}</h1>
          {intro && <p className="lead mt-6 max-w-[52ch]">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {photo && (
          <Photo
            name={photo.name}
            alt={photo.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:max-h-[38rem]"
          />
        )}
      </div>
    </section>
  );
}
