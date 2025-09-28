import Image from "next/image"

type Project = {
  title: string
  description: string
  image: string
}

const projects: Project[] = [
  {
    title: "Rumah Taman",
    description: "Hunian minimalis dengan pencahayaan alami maksimal.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/arsitektur-minimalis-rumah-hitam-putih-oGZAAXq1VGxO9D3CiGMSMi1S8DxoCj.jpg",
  },
  {
    title: "Kantor Terbuka",
    description: "Ruang kerja terbuka dengan material industrial.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/kantor-modern-minimalis-hitam-putih-V8pamEZ5TdVao0maSEi9dMReqLI8tp.jpg",
  },
  {
    title: "Studio Kreatif",
    description: "Optimasi ruang kecil untuk produktivitas tim kreatif.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/studio-kreatif-minimalis-hitam-putih-8KcRCGeQC56TOnsucS1LQsEQooWRdj.jpg",
  },
  {
    title: "Kafe Sudut",
    description: "Atmosfer nyaman dengan permainan tekstur alami.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/kafe-minimalis-interior-hitam-putih-0pTjpbxZOjQXj9iuyolW4KxRN13d1B.jpg",
  },
  {
    title: "Galeri Seni",
    description: "Ruang display netral menonjolkan karya seni.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/galeri-seni-minimalis-hitam-putih-WpbOhVCo8wr3T82EKGip5M1FK7sCOI.jpg",
  },
  {
    title: "Paviliun Taman",
    description: "Struktur ringan menyatu dengan lanskap.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/paviliun-taman-arsitektur-hitam-putih-iJtoD750LJ286jfr0EcKAWRDEO4Nmn.jpg",
  },
]

export default function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, idx) => (
        <article key={idx}>
          <div className="group relative overflow-hidden bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="relative aspect-[4/3]">
              <Image
                src={p.image || "/placeholder.svg"}
                alt={p.title}
                fill
                className="object-cover transition-all duration-500"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                priority={idx < 3}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-200 leading-relaxed">{p.description}</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}