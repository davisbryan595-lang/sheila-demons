import Image from "next/image"

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white/30 backdrop-blur-sm">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Work Gallery</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              See the transformation. From cluttered to crystal clear, we leave every space sparkling.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-2 rounded-full bg-primary text-white text-sm font-medium shadow-md">All</span>
            <span className="px-4 py-2 rounded-full bg-white/50 hover:bg-white text-foreground text-sm font-medium cursor-pointer transition-colors">Residential</span>
            <span className="px-4 py-2 rounded-full bg-white/50 hover:bg-white text-foreground text-sm font-medium cursor-pointer transition-colors">Commercial</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {/* Masonry-style grid using row spans */}
          <div className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/sparkling-clean-kitchen-island-modern.jpg"
              alt="Clean Kitchen"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">Kitchen Deep Clean</p>
            </div>
          </div>
          
          <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/clean-bathroom-sink-faucet-chrome-shine.jpg"
              alt="Bathroom Detail"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">Bathroom Sanitization</p>
            </div>
          </div>
          
          <div className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/clean-living-room-hardwood-floors-sunlight.jpg"
              alt="Living Room"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">Living Area Refresh</p>
            </div>
          </div>
          
          <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/clean-office-desk-workspace-organized.jpg"
              alt="Office Space"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium">Commercial Cleaning</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
