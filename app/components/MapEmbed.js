export default function MapEmbed({ lat, lng }) {
    return (
        <section className="bg-gray-200 h-64 w-full flex items-center justify-center">
            <div className="text-center">
                <p className="text-gray-500 font-semibold italic">Map Embed</p>
                <p className="text-xs text-gray-400">Coordinates: {lat}, {lng}</p>
            </div>
        </section>
    )
}
