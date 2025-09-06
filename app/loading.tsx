import { Leaf } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-indigo-50 flex items-center justify-center">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="animate-spin">
            <Leaf className="h-12 w-12 text-primary" />
          </div>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading EcoFinds</h2>
        <p className="text-gray-600">Finding sustainable treasures...</p>
      </div>
    </div>
  )
}
