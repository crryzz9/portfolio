import { FiArrowUpRight } from 'react-icons/fi'

export const ProjectStatus = ({ label }) => (
	<p className="flex w-fit items-center gap-2 text-sm font-semibold text-blue-300">
		<span aria-hidden="true" className="size-2 rounded-full bg-blue-400" />
		{label}
	</p>
)

export const TechTags = ({ tech }) => (
	<ul className="flex flex-wrap gap-2" translate="no">
		{tech.map((name) => (
			<li key={name} className="rounded-full border border-white/25 px-3 py-1 text-sm text-gray-200">{name}</li>
		))}
	</ul>
)

export const ProjectLinks = ({ project, t }) =>
	[...project.repos, ...(project.demo ? [{ label: t.demo, url: project.demo }] : [])].map(({ label, url }) => (
		<a
			key={url}
			href={url}
			target="_blank"
			rel="noreferrer"
			className="flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-semibold transition-colors hover:border-blue-400 hover:bg-white/10"
		>
			{label}
			<FiArrowUpRight aria-hidden="true" className="text-xl" />
		</a>
	))
