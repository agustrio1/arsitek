function IconChat({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 8h10M7 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 5h16v10H8l-4 4V5z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function IconDraft({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h12M4 10h8M4 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 6l4 4-8 8H8v-4l8-8z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function IconBuild({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 21l3-3h4l7-7a4 4 0 10-5.657-5.657L4 12v4L3 21z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

const steps = [
  {
    title: "Konsultasi",
    desc: "Memahami kebutuhan, gaya, dan anggaran Anda.",
    Icon: IconChat,
  },
  {
    title: "Perancangan",
    desc: "Konsep hingga gambar teknis siap konstruksi.",
    Icon: IconDraft,
  },
  {
    title: "Konstruksi",
    desc: "Pendampingan pelaksanaan hingga serah terima.",
    Icon: IconBuild,
  },
]

export default function ProcessSteps() {
  return (
    <div className="py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {steps.map(({ title, desc, Icon }) => (
          <div key={title} className="text-center">
            <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}