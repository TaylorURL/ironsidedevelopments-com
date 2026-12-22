import Photo from './Photo';

/** Jobs in a two-column grid; a `wide` one takes the full row. */
export default function ProjectGrid({ projects }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.photo} className={project.wide ? 'md:col-span-2' : ''}>
          <Photo
            name={project.photo}
            alt={project.alt}
            sizes={
              project.wide ? '(min-width: 1312px) 1248px, 100vw' : '(min-width: 768px) 50vw, 100vw'
            }
            className={`w-full ${project.wide ? 'aspect-[4/3] md:aspect-[2/1]' : 'aspect-[4/3]'}`}
          />
          <h3 className="mt-4 text-xl">{project.title}</h3>
          <p className="mt-1 max-w-prose">{project.body}</p>
        </li>
      ))}
    </ul>
  );
}
